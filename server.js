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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));