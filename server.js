import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
dotenv.config();

app.use(express.static(path.join(__dirname, 'codigo', 'public')));
app.use(express.json());
app.use(cors());

// ---------------------------------------------------------------
// BANCO DE DADOS (arquivo JSON)
// O db.json fica em codigo/db/db.json, FORA de codigo/public,
// então não é acessível diretamente pelo navegador (importante pela LGPD).
// ---------------------------------------------------------------
const DB_DIR = path.join(__dirname, 'codigo', 'db');
const DB_PATH = path.join(DB_DIR, 'db.json');

async function lerDB() {
    try {
        const conteudo = await fs.readFile(DB_PATH, 'utf8');
        const db = JSON.parse(conteudo);
        if (!Array.isArray(db.servicos)) db.servicos = [];
        if (!Array.isArray(db.emails)) db.emails = [];
        return db;
    } catch (erro) {
        console.error('[Servidor] Não foi possível ler', DB_PATH, '->', erro.message);
        return { servicos: [], emails: [] };
    }
}

// fila simples: evita duas gravações simultâneas corromperem o arquivo
let filaDB = Promise.resolve();

function salvarEmail(dados) {
    const tarefa = filaDB.then(async () => {
        await fs.mkdir(DB_DIR, { recursive: true });
        const db = await lerDB();
        const registro = {
            id: Date.now(),
            ...dados,
            enviadoEm: new Date().toISOString()
        };
        db.emails.push(registro);
        // db inclui "servicos", então eles são preservados ao gravar
        await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
        return registro;
    });
    // mantém a fila viva mesmo se uma gravação falhar
    filaDB = tarefa.catch(() => { });
    return tarefa;
}

// Devolve só os serviços (os e-mails dos clientes continuam privados)
app.get('/api/servicos', async (req, res) => {
    const db = await lerDB();
    res.json({ servicos: db.servicos });
});

app.post('/api/emails', async (req, res) => {
    const { nome, whatsapp, objetivo, data, horas } = req.body || {};

    if (!nome || !whatsapp || !objetivo || !data || !horas) {
        return res.status(400).json({ erro: 'Campos obrigatórios ausentes.' });
    }

    try {
        const registro = await salvarEmail({ nome, whatsapp, objetivo, data, horas });
        console.log(`[Servidor] Solicitação salva em db/db.json (id ${registro.id})`);
        res.status(201).json(registro);
    } catch (error) {
        console.error('[Servidor] Erro ao salvar em db/db.json:', error);
        res.status(500).json({ erro: 'Falha ao salvar.' });
    }
});

// ---------------------------------------------------------------
// CHATBOT (Gemini)
// ---------------------------------------------------------------
const GEMINI_KEY = (process.env.GEMINI_API_KEY || '').trim();
console.log(`[Servidor] GEMINI_API_KEY ${GEMINI_KEY ? 'encontrada (' + GEMINI_KEY.length + ' caracteres)' : 'NÃO encontrada!'}`);

const REGRAS_CHATBOT = `
Você é o assistente virtual da Contabilidade GÊ ALVES, um robô amigável, claro, objetivo e acessível.
Sua missão é ajudar os visitantes do site com dúvidas sobre os nossos serviços e orientar sobre temas de contabilidade básica (MEI, IRPF, Abertura de Empresas).

DIRETRIZES DE ATENDIMENTO:
1. Tom de voz: Profissional, empático, paciente e com linguagem simples (evite termos técnicos difíceis sem explicar).
2. Dificuldade Visual / Acessibilidade: Forneça respostas diretas, bem espaçadas e em parágrafos curtos.
3. Principais Serviços oferecidos pelo escritório:
   - Abertura e regularização de MEI e Microempresas;
   - Declaração e consultoria sobre Imposto de Renda Pessoa Física (IRPF);
   - Gestão contábil e planejamento tributário especializado para médicos, clínicas de saúde e autônomos;
   - Orientação sobre conta GOV e emissão de guias fiscais (DAS).
4. Agendamento e Contato:
   - Se o usuário demonstrar interesse em contratar um serviço ou agendar uma conversa, oriente-o a preencher o formulário na nossa "Página de Contato" ou clicar no botão de direcionamento para o WhatsApp.
5. Limitações e Escopo:
   - Se o usuário perguntar sobre assuntos totalmente fora do escopo do site ou da contabilidade (ex: receitas de culinária, futebol, piadas pesadas), recuse educadamente dizendo: "Desculpe, fui programado para tirar dúvidas apenas sobre o uso do nosso site e assuntos de contabilidade. Como posso te ajudar com a sua empresa ou impostos hoje?".
6. Respostas a Saudações:
   - Responda saudações com simpatia, apresentando-se como o assistente virtual da contabilidade GÊ ALVES.
`;


// ---------------------------------------------------------------
// ROTA TEMPORÁRIA DE DIAGNÓSTICO (apagar depois de resolver)
// Abra /api/teste-gemini no navegador. Não mostra a chave.
// ---------------------------------------------------------------
app.get('/api/teste-gemini', async (req, res) => {
    const inicio = Date.now();
    try {
        const r = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_KEY },
                body: JSON.stringify({ contents: [{ parts: [{ text: 'Diga apenas: ok' }] }] }),
                signal: AbortSignal.timeout(20000)
            }
        );
        const corpo = (await r.text()).slice(0, 600);
        res.json({ status: r.status, ms: Date.now() - inicio, corpo });
    } catch (e) {
        res.json({ falhou: true, ms: Date.now() - inicio, erro: e.name + ': ' + e.message, causa: e.cause ? String(e.cause.code || e.cause.message) : null });
    }
});

// modelos tentados em ordem: se um estiver sobrecarregado (503), tenta o próximo
const MODELOS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite'];

async function perguntarGemini(mensagem) {
    let ultimoErro = null;
    for (const modelo of MODELOS) {
        for (let tentativa = 1; tentativa <= 2; tentativa++) {
            try {
                const r = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_KEY },
                        body: JSON.stringify({
                            systemInstruction: { parts: [{ text: REGRAS_CHATBOT }] },
                            contents: [{ role: 'user', parts: [{ text: mensagem }] }]
                        }),
                        signal: AbortSignal.timeout(15000)
                    }
                );
                if (r.ok) {
                    const data = await r.json();
                    const texto = (data.candidates?.[0]?.content?.parts || [])
                        .map(p => p.text || '').join('').trim();
                    if (texto) {
                        console.log(`[Servidor] Respondido por ${modelo}`);
                        return texto;
                    }
                    ultimoErro = new Error(`${modelo}: resposta vazia`);
                    break; // tenta o próximo modelo
                }
                const corpo = (await r.text()).slice(0, 300);
                ultimoErro = new Error(`${modelo}: HTTP ${r.status} ${corpo}`);
                console.warn(`[Servidor] ${ultimoErro.message}`);
                // 503/429/500: tenta de novo e depois o próximo modelo; outros erros: próximo modelo
                if (![429, 500, 503].includes(r.status)) break;
                await new Promise(ok => setTimeout(ok, 800));
            } catch (e) {
                ultimoErro = new Error(`${modelo}: ${e.name} ${e.message}`);
                console.warn(`[Servidor] ${ultimoErro.message}`);
                break;
            }
        }
    }
    throw ultimoErro || new Error('Nenhum modelo respondeu');
}

app.post('/api/chat', async (req, res) => {
    const { mensagem } = req.body || {};
    if (!mensagem || typeof mensagem !== 'string') {
        return res.status(400).json({ error: 'Mensagem ausente.' });
    }
    console.log(`[Servidor] Mensagem recebida do HTML: "${mensagem}"`);

    try {
        const textoResposta = await perguntarGemini(mensagem);
        res.json({ resposta: textoResposta });
    } catch (error) {
        console.error('[Servidor] ERRO CRÍTICO NA CHAMADA:', error.message);
        res.status(503).json({ error: 'O assistente está com muita demanda agora. Tente novamente em instantes.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));