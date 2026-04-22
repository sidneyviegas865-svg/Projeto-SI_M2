const quizData = [
    { question: "O que é phishing?", a: "Um tipo de firewall", b: "Tentativa de roubar dados fingindo ser entidade confiável", c: "Um antivírus", d: "Um cabo de rede", correct: "b" },
    { question: "Qual destas é a senha mais segura?", a: "123456", b: "qwerty", c: "Ana2005", d: "T9#kL2$pQ!", correct: "d" },
    { question: "Para que serve um antivírus?", a: "Melhorar gráficos do PC", b: "Proteger contra malware", c: "Aumentar velocidade da internet", d: "Criar backups", correct: "b" },
    { question: "O que significa HTTPS?", a: "Site com jogos", b: "Ligação segura com criptografia", c: "Site gratuito", d: "Ligação lenta", correct: "b" },
    { question: "O que é autenticação de dois fatores?", a: "Duas pessoas na mesma conta", b: "Senha + confirmação extra", c: "Dois antivírus", d: "Dois e-mails", correct: "b" },
    { question: "O que é malware?", a: "Programa malicioso", b: "Programa educativo", c: "Hardware antigo", d: "Sistema operativo", correct: "a" },
    { question: "Qual é a função de uma firewall?", a: "Arrefecer o computador", b: "Bloquear acessos não autorizados", c: "Guardar senhas", d: "Atualizar programas", correct: "b" },
    { question: "O que é um ataque de força bruta?", a: "Tentar muitas senhas até acertar", b: "Desligar o servidor", c: "Roubar cabos", d: "Ataque físico", correct: "a" },
    { question: "Backups servem para:", a: "Apagar ficheiros", b: "Guardar cópias de segurança", c: "Aumentar RAM", d: "Remover vírus", correct: "b" },
    { question: "Engenharia social é:", a: "Construção de redes sociais", b: "Manipular pessoas para obter informação", c: "Criar antivírus", d: "Programação avançada", correct: "b" }
];

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizData[currentQuestion];
    quiz.innerHTML = `
        <h2>${currentQuestion + 1}. ${q.question}</h2>
        <label onclick="checkAnswer(this, 'a')">${q.a}</label>
        <label onclick="checkAnswer(this, 'b')">${q.b}</label>
        <label onclick="checkAnswer(this, 'c')">${q.c}</label>
        <label onclick="checkAnswer(this, 'd')">${q.d}</label>
    `;
    nextBtn.style.display = "none";
}

function checkAnswer(element, answer) {
    const correta = quizData[currentQuestion].correct;
    const labels = quiz.querySelectorAll("label");

    // Bloqueia todos os labels
    labels.forEach(l => l.style.pointerEvents = "none");

    if (answer === correta) {
        element.classList.add("correto");
        score++;
    } else {
        element.classList.add("errado");
        // Destaca a correta
        labels.forEach(l => {
            if (l.textContent === quizData[currentQuestion][correta]) {
                l.classList.add("correto");
            }
        });
    }

    nextBtn.style.display = "inline-block";
}

// Botão próxima pergunta
nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        quiz.innerHTML = "";
        nextBtn.style.display = "none";
        result.innerHTML = `🎉 Quiz Terminado! Acertaste ${score} de ${quizData.length}!`;
    }
});

// Carrega primeira pergunta
loadQuestion();