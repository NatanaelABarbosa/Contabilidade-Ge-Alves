const SERVICE_ID = "service_trcxu0v"
const TEMPLATE_ID = "template_jttch4m"

async function salvarNoBanco(dados) {
  const resposta = await fetch("/api/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });
  if (!resposta.ok) {
    throw new Error(`Falha ao salvar no banco (HTTP ${resposta.status})`);
  }
  return resposta.json();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("consultationForm");

  const dataInput = document.getElementById("data");
  const horaInput = document.getElementById("horas");

  const HORA_ABERTURA = "10:00";
  const HORA_FECHAMENTO = "18:00";

  function validarAgendamento() {
    const hoje = new Date().toLocaleDateString("sv-SE");
    const agora = new Date().toTimeString().slice(0, 5);
    const ehHoje = dataInput.value === hoje;

    dataInput.min = hoje;
    let erroData = "";
    if (dataInput.value && dataInput.value < hoje) {
      erroData = "Escolha hoje ou uma data futura.";
    } else if (ehHoje && agora >= HORA_FECHAMENTO) {
      erroData = "O atendimento de hoje já encerrou. Escolha outra data.";
    }
    dataInput.setCustomValidity(erroData);

    const minimo = ehHoje && agora > HORA_ABERTURA ? agora : HORA_ABERTURA;
    horaInput.min = minimo;
    horaInput.max = HORA_FECHAMENTO;

    let erroHora = "";
    if (horaInput.value) {
      if (horaInput.value < HORA_ABERTURA || horaInput.value > HORA_FECHAMENTO) {
        erroHora = `Escolha um horário entre ${HORA_ABERTURA} e ${HORA_FECHAMENTO}.`;
      } else if (ehHoje && horaInput.value <= agora) {
        erroHora = "Para hoje, escolha um horário depois de agora.";
      }
    }
    horaInput.setCustomValidity(erroHora);
  }

  dataInput.addEventListener("input", validarAgendamento);
  horaInput.addEventListener("input", validarAgendamento);
  validarAgendamento();

  if (form) {
    const nomeInput = document.getElementById("nome");
    const whatsappInput = document.getElementById("whatsapp");

    nomeInput.addEventListener("input", () => {
      nomeInput.value = nomeInput.value
        .replace(/[^\p{L}\s'-]/gu, "")
        .replace(/^\s+/, "")
        .replace(/\s{2,}/g, " ");
      nomeInput.setCustomValidity(
        nomeInput.value.trim().length >= 2 ? "" : "Digite seu nome (apenas letras)."
      );
    });

    function formatarWhatsapp(valor) {
      let d = valor.replace(/\D/g, "");
      if (d.length > 11 && d.startsWith("55")) d = d.slice(2); // aceita colar com +55
      d = d.slice(0, 11);
      if (d.length === 0) return "";
      if (d.length <= 2) return `(${d}`;
      if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
      return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    }

    whatsappInput.addEventListener("input", () => {
      whatsappInput.value = formatarWhatsapp(whatsappInput.value);
      const valido = /^\([1-9][1-9]\) 9\d{4}-\d{4}$/.test(whatsappInput.value);
      whatsappInput.setCustomValidity(
        valido ? "" : "Digite um WhatsApp válido: (xx) 9xxxx-xxxx."
      );
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      validarAgendamento();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const botao = form.querySelector('button[type="submit"]');
      const textoBotao = botao.querySelector('span');
      const textoOriginal = textoBotao.textContent;

      const time = new Date().toLocaleTimeString("pt-BR")

      const nome = nomeInput.value.trim();
      const objetivo = document.getElementById("objetivo").value;
      const whatsapp = whatsappInput.value;
      const dataISO = document.getElementById("data").value;
      const horas = document.getElementById("horas").value;

      const data = dataISO.split("-").reverse().join("/");

      botao.disabled = true;
      textoBotao.textContent = 'Enviando...';

      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
          nome: nome,
          whatsapp: whatsapp,
          whatsapp_numeros: whatsapp.replace(/\D/g, ''),
          objetivo: objetivo,
          data: data,
          horas: horas,
          time: time
        });
        
        try {
          await salvarNoBanco({ nome, whatsapp, objetivo, data: dataISO, horas });
        } catch (erroDb) {
          console.error('Erro ao salvar em db/db.json:', erroDb);
        }

        form.reset();
        alert(`Obrigado ${nome}! Sua solicitação para "${objetivo}" no dia ${data} às ${horas} foi enviada com sucesso. Confira seu WhatsApp de número ${whatsapp} para ver a resposta.`);
      } catch (err) {
        console.error('Erro EmailJS:', err);
        alert('Não foi possível enviar agora. Tente pelo botão "Agendar por WhatsApp".');
      } finally {
        botao.disabled = false;
        textoBotao.textContent = textoOriginal;
      }
    });
  }
});