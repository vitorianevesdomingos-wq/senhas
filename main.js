// Base de dados das senhas mais ridículas e comuns
const absurdPasswords = {
    "123456": "Um clássico da preguiça humana. Parabéns, você foi hackeado antes de terminar de digitar.",
    "password": "Criatividade level zero. É o equivalente a trancar a casa e deixar a chave na fechadura pelo lado de fora.",
    "senha": "Em português para o hacker brasileiro ter menos trabalho ainda.",
    "123456789": "Ah, parabéns pela evolução! Adicionar mais três números não salvou sua pele.",
    "qwerty": "Apenas arrastou o dedo pela primeira linha do teclado. Um robô descobre isso em 0.0001 segundos.",
    "111111": "Para quem tem amnésia severa. Horrível.",
    "admin": "Se essa for sua senha, você merece ter o histórico do navegador exposto."
};

// Dados para popular o Mural da Vergonha
const topAbsurdList = [
    { pwd: "123456", desc: "A campeã mundial incontestável do desleixo digital." },
    { pwd: "password", desc: "A senha que diz literalmente: 'Não quero segurança'." },
    { pwd: "qwerty", desc: "Favorita de quem digita olhando fixamente para o teclado." },
    { pwd: "111111", desc: "Usada por pessoas que acham que padrões lineares confundem robôs." }
];

// Elementos do DOM
const passwordInput = document.getElementById('passwordInput');
const feedbackContainer = document.getElementById('feedbackContainer');
const meterProgress = document.getElementById('meterProgress');
const verdictText = document.getElementById('verdictText');
const timeValue = document.getElementById('timeValue');
const btnGenerate = document.getElementById('btnGenerate');
const generatedPassword = document.getElementById('generatedPassword');
const hallOfShame = document.getElementById('hallOfShame');

// Inicializar Mural da Vergonha
function initHallOfShame() {
    hallOfShame.innerHTML = topAbsurdList.map(item => `
        <div class="shame-card">
            <h3>"${item.pwd}"</h3>
            <p>${item.desc}</p>
        </div>
    `).join('');
}

// Lógica do validador interativo
passwordInput.addEventListener('input', (e) => {
    const value = e.target.value.trim().toLowerCase();

    if (value === "") {
        feedbackContainer.classList.add('hidden');
        return;
    }

    feedbackContainer.classList.remove('hidden');

    // Caso 1: É uma senha explicitamente absurda da nossa lista
    if (absurdPasswords[value]) {
        meterProgress.style.width = "5%";
        meterProgress.style.backgroundColor = "var(--accent-red)";
        verdictText.innerText = absurdPasswords[value];
        verdictText.style.color = "var(--accent-red)";
        timeValue.innerText = "0.00 milissegundos (Já foi hackeado)";
        return;
    }

    // Caso 2: Avaliação baseada no comprimento básico (Lógica genérica simples)
    if (value.length < 6) {
        meterProgress.style.width = "25%";
        meterProgress.style.backgroundColor = "var(--accent-red)";
        verdictText.innerText = "Curta demais! Um celular velho quebra essa senha em minutos.";
        verdictText.style.color = "var(--accent-red)";
        timeValue.innerText = "3 segundos";
    } else if (value.length >= 6 && value.length < 10) {
        meterProgress.style.width = "60%";
        meterProgress.style.backgroundColor = "var(--accent-yellow)";
        verdictText.innerText = "Ainda é fraca. Se não tiver símbolos e letras maiúsculas, vai dar ruim.";
        verdictText.style.color = "var(--accent-yellow)";
        timeValue.innerText = "Algumas horas";
    } else {
        meterProgress.style.width = "100%";
        meterProgress.style.backgroundColor = "var(--accent-green)";
        verdictText.innerText = "Olha só, temos um profissional aqui! Essa parece aceitável.";
        verdictText.style.color = "var(--accent-green)";
        timeValue.innerText = "Vários séculos";
    }
});

// Lógica do Gerador de Senhas Seguras
btnGenerate.addEventListener('click', () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+=-";
    let password = "";
    for (let i = 0; i < 14; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    generatedPassword.value = password;
});

// Executar ao carregar a página
initHallOfShame();
