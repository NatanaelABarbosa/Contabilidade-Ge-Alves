window.addEventListener('DOMContentLoaded', function() {
    const btnOpen = document.getElementById('chatbot-btn');
    const btnClose = document.getElementById('chatbot-close');
    const chatBox = document.getElementById('chatbot-box');
    const inputMsg = document.getElementById('chatbot-input');
    const btnSend = document.getElementById('chatbot-send');
    const messagesContainer = document.getElementById('chatbot-messages');

    // o front-end e o backend rodam no mesmo servidor, então basta o caminho relativo
    const API_URL = '/api/chat';

    if (btnOpen && chatBox) {
        btnOpen.onclick = function(e) {
            e.preventDefault();
            chatBox.classList.toggle('chatbot-hidden');
        };
    }

    if (btnClose && chatBox) {
        btnClose.onclick = function(e) {
            e.preventDefault();
            chatBox.classList.add('chatbot-hidden');
        };
    }

    if (btnSend && inputMsg) {
        btnSend.onclick = enviarMensagem;
        inputMsg.onkeypress = function(e) {
            if (e.key === 'Enter') enviarMensagem();
        };
    }

    async function enviarMensagem() {
        const texto = inputMsg.value.trim();
        if (!texto) return;

        adicionarMensagem(texto, 'user');
        inputMsg.value = '';

        const msgCarregando = adicionarMensagem('Digitando...', 'bot');

        try {
            const resposta = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mensagem: texto }),
                signal: AbortSignal.timeout(45000)
            });

            const data = await resposta.json();
            msgCarregando.remove();

            if (data.resposta) {
                adicionarMensagem(data.resposta, 'bot');
            } else {
                adicionarMensagem(data.error || 'Desculpe, ocorreu um problema no servidor.', 'bot');
            }
        } catch (error) {
            console.error('Erro na requisição:', error);
            msgCarregando.remove();
            adicionarMensagem('Não foi possível conectar ao servidor.', 'bot');
        }
    }

    function adicionarMensagem(texto, tipo) {
        const div = document.createElement('div');
        div.classList.add('msg', tipo);
    
        const escapado = texto
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    
        div.innerHTML = escapado
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
    
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return div;
    }
});