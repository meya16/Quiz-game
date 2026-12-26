const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");

const quizScreen = document.getElementById("quiz-screen");
const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const scoreSpan = document.getElementById("score");
const answersContainer = document.getElementById("answers-container");
const progressBar = document.getElementById("progress-bar");
const progress = document.getElementById("progress");

const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const maxScore = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const totalQuestionSpan = document.getElementById("totalquestion");

const quizQuestion = [
    {
        question: "What is the capital of Algeria?",
        answer: [
            { text: "London", correct: false },
            { text: "Alger", correct: true },
            { text: "Paris", correct: false },
            { text: "Dubai", correct: false },
        ]
    },

    {
        question: "Which planet is known as the Red Planet?",
        answer: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ]
    },

    {
        question: "What is the largest ocean in the world?",
        answer: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false },
        ]
    },

    {
        question: "How many continents are there?",
        answer: [
            { text: "5", correct: false },
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "8", correct: false },
        ]
    },

    {
        question: "Who invented the telephone?",
        answer: [
            { text: "Thomas Edison", correct: false },
            { text: "Alexander Graham Bell", correct: true },
            { text: "Albert Einstein", correct: false },
            { text: "Isaac Newton", correct: false },
        ]
    }
]


let currentQstIndex = 0;
let score = 0;
let answerDisabled = false;


totalQuestionSpan.textContent = quizQuestion.length;
maxScore.textContent = quizQuestion.length;

//event listeners

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);


function startQuiz() {
    //reset vars
    currentQstIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}


function showQuestion() {
    //reset state

    answerDisabled = false;

    const currentQuestion = quizQuestion[currentQstIndex];
    currentQuestionSpan.textContent = currentQstIndex + 1;

    const progressPercent = (currentQstIndex / quizQuestion.length) * 100;

    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;


    answersContainer.innerHTML = "";

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer)
        answersContainer.append(button);


    })



}


function selectAnswer(event) {
    if (answerDisabled) return
    answerDisabled = true

    const selectButton = event.target;
    const isCorrect = selectButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQstIndex++;

        if (currentQstIndex < quizQuestion.length) {
            showQuestion()
        }
        else {
            showResult()
        }
    }, 1000)

}


function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScore.textContent = score;

    const percentage = (score / quizQuestion.length) * 100;

    if (percentage === 1000) {
        resultMessage.textContent = "Perfect ! You are genuis !";
    }
    else if (percentage >= 80) {
        resultMessage.textContent = "Great job! ";

    }
    else if (percentage >= 60) {
        resultMessage.textContent = "Great effort! ";

    }

    else if (percentage >= 40) {
        resultMessage.textContent = " Not bad! ";

    }

    else {
        resultMessage.textContent = "Keep studying! ";

    }
}

function restartQuiz() {

    resultScreen.classList.remove("active");

    startQuiz();
}