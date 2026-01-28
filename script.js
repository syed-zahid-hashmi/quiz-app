const quizQuestions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["Faisalabad", "Islamabad", "Karachi", "Lahore"],
        answer: "Islamabad"
    },
    {
        question: "2 + '2' equals?",
        options: ["44", "4", "22", "2"],
        answer: "22"
    },
    {
        question: "Which language is used for web pages?",
        options: ["Python", "HTML", "C++", "Java"],
        answer: "HTML"
    },
    {
        question: "Which tag is used for JavaScript?",
        options: ["<js>", "<script>", "<javascript>", "<code>"],
        answer: "<script>"
    },
    {
        question: "CSS stands for?",
        options: [
            "Cascading Style Sheets",
            "Color Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let current = 0;
let score = 0;

function showQuestion() {
    let questionText = document.getElementById("questionText");
    let optionsList = document.getElementById("optionsList");
    let result = document.getElementById("result");

    if (current === quizQuestions.length) {
        questionText.innerText = "";
        optionsList.innerHTML = "";
        result.innerText = "Your score: " + score + "/" + quizQuestions.length;
        return;
    }

    let q = quizQuestions[current];
    questionText.innerText = q.question;
    optionsList.innerHTML = "";
    
    for (let i = 0; i < q.options.length; i++) {
        let li = document.createElement("li");
        let btn = document.createElement("button");
        btn.innerText = q.options[i];
        btn.onclick = function () {
            if (q.options[i] === q.answer) { score++; }
            current++;
            showQuestion();
        };
        li.appendChild(btn);
        optionsList.appendChild(li);
    }
}

showQuestion();











let modeBtn = document.getElementById("modeBtn");
modeBtn.onclick = function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        modeBtn.innerText = "☀️ Light Mode";
    } else {
        modeBtn.innerText = "🌙 Dark Mode";
    }
};
