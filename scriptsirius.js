// Mensagem de boas-vindas de acordo com o horário:
function mensagemBoasVindas() {

    // Obtém a hora atual:
    let hora = new Date().getHours();

    // Localiza o parágrafo no HTML:
    let mensagem = document.getElementById("mensagem-boas-vindas");

    // Define a mensagem de acordo com o horário:
    if (hora >= 6 && hora < 12) {
        mensagem.textContent = "Bom dia! Seja bem-vindo ao Sírius Patinhas!";

    } else if (hora >= 12 && hora < 18) {
        mensagem.textContent = "Boa tarde! Seja bem-vindo ao Sírius Patinhas!";

    } else {
        mensagem.textContent = "Boa noite! Seja bem-vindo ao Sírius Patinhas!";
    }
}

// Executa a função:
mensagemBoasVindas();

// Verifica o envio do formulário de cadastro:
document.getElementById("formCadastro").addEventListener("submit", function(event) {

    // Impede o envio automático do formulário:
    event.preventDefault();

    // Atualiza o horário mínimo antes de validar:
    atualizarHorarioMinimo();

    // Verifica se o horário escolhido já passou:
    let agora = new Date();

    let dataAtual = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}-${String(agora.getDate()).padStart(2, "0")}`;

    let horaAtual = `${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;

    if (campoData.value === dataAtual && campoHorario.value < horaAtual) {
    alert("O horário escolhido já passou. Selecione um horário posterior ao atual.");
    return;
    }

    // Exibe uma mensagem de sucesso:
    alert("Formulário preenchido com sucesso! Obrigado por escolher o Sírius Patinhas!");

});

// Define a data mínima para o agendamento:
let campoData = document.getElementById("data");

// Obtém a data atual:
let hoje = new Date();

// Ajusta a data para o formato YYYY-MM-DD:
let ano = hoje.getFullYear();
let mes = String(hoje.getMonth() + 1).padStart(2, "0");
let dia = String(hoje.getDate()).padStart(2, "0");

// Define a data mínima no calendário:
campoData.min = `${ano}-${mes}-${dia};`

// Define o horário mínimo quando o agendamento é para hoje:
let campoHorario = document.getElementById("horario");

function atualizarHorarioMinimo() {

    // Obtém a data e o horário atuais:
    let agora = new Date();

    // Monta a data atual no formato YYYY-MM-DD:
    let dataAtual = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}-${String(agora.getDate()).padStart(2, "0")}`;

    // Verifica se a data escolhida é hoje:
    if (campoData.value === dataAtual) {

        // Obtém a hora e os minutos atuais:
        let hora = String(agora.getHours()).padStart(2, "0");
        let minuto = String(agora.getMinutes()).padStart(2, "0");

        // Define o horário mínimo:
        campoHorario.min = `${hora}:${minuto};`

    } else {

        // Remove o limite de horário para datas futuras:
        campoHorario.min = "";
    }
}

// Atualiza o horário mínimo quando a data é alterada:
campoData.addEventListener("change", atualizarHorarioMinimo);

// Executa a verificação ao carregar a página:
atualizarHorarioMinimo();