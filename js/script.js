
// ===================================
// 1. QUESTION BANK - 30 QUESTIONS
// ===================================

const questions = [

    // EASY QUESTIONS (1-10)

    {
        question: "What is 5 + 7?",
        options: ["10", "11", "12", "13"],
        answer: "12"
    },
    {
        question: "What is 8 × 6?",
        options: ["42", "48", "54", "56"],
        answer: "48"
    },
    {
        question: "What is 100 ÷ 4?",
        options: ["20", "25", "30", "40"],
        answer: "25"
    },
    {
        question: "What is 15 - 9?",
        options: ["4", "5", "6", "7"],
        answer: "6"
    },
    {
        question: "What is 12 × 3?",
        options: ["30", "32", "36", "40"],
        answer: "36"
    },
    {
        question: "What is 81 ÷ 9?",
        options: ["7", "8", "9", "10"],
        answer: "9"
    },
    {
        question: "What is 25 + 38?",
        options: ["53", "63", "73", "65"],
        answer: "63"
    },
    {
        question: "What is 50 - 17?",
        options: ["31", "32", "33", "34"],
        answer: "33"
    },
    {
        question: "What is 7 × 7?",
        options: ["42", "48", "49", "56"],
        answer: "49"
    },
    {
        question: "What is 144 ÷ 12?",
        options: ["10", "11", "12", "14"],
        answer: "12"
    },

    // MEDIUM QUESTIONS (11-20)

    {
        question: "What is 20% of 150?",
        options: ["20", "25", "30", "35"],
        answer: "30"
    },
    {
        question: "What is 3/4 of 80?",
        options: ["40", "50", "60", "70"],
        answer: "60"
    },
    {
        question: "Solve: 5x = 45. What is x?",
        options: ["5", "8", "9", "10"],
        answer: "9"
    },
    {
        question: "What is 2.5 + 3.75?",
        options: ["5.25", "6.00", "6.25", "6.75"],
        answer: "6.25"
    },
    {
        question: "A shirt costs Rs. 800. Its price increases by 10%. What is the new price?",
        options: ["Rs. 820", "Rs. 860", "Rs. 880", "Rs. 900"],
        answer: "Rs. 880"
    },
    {
        question: "What is the average of 10, 20, and 30?",
        options: ["15", "20", "25", "30"],
        answer: "20"
    },
    {
        question: "Simplify: 3² + 4²",
        options: ["12", "20", "25", "49"],
        answer: "25"
    },
    {
        question: "If 5 notebooks cost Rs. 250, what is the cost of one notebook?",
        options: ["Rs. 40", "Rs. 45", "Rs. 50", "Rs. 55"],
        answer: "Rs. 50"
    },
    {
        question: "What is the perimeter of a square with a side of 6 cm?",
        options: ["12 cm", "18 cm", "24 cm", "36 cm"],
        answer: "24 cm"
    },
    {
        question: "What is 15% of 200?",
        options: ["20", "25", "30", "35"],
        answer: "30"
    },

    // DIFFICULT QUESTIONS (21-30)

    {
        question: "Solve: 3x + 7 = 25. What is x?",
        options: ["4", "5", "6", "7"],
        answer: "6"
    },
    {
        question: "What is the square root of 196?",
        options: ["12", "13", "14", "16"],
        answer: "14"
    },
    {
        question: "A product costs Rs. 500 and is sold for Rs. 650. What is the profit percentage?",
        options: ["20%", "25%", "30%", "35%"],
        answer: "30%"
    },
    {
        question: "What is the area of a rectangle with length 12 cm and width 8 cm?",
        options: ["80 cm²", "88 cm²", "96 cm²", "100 cm²"],
        answer: "96 cm²"
    },
    {
        question: "If the ratio of two numbers is 2:3 and their sum is 40, what is the larger number?",
        options: ["16", "20", "24", "30"],
        answer: "24"
    },
    {
        question: "Solve: 2(x + 3) = 18. What is x?",
        options: ["3", "5", "6", "9"],
        answer: "6"
    },
    {
        question: "What is 40% of 350?",
        options: ["120", "130", "140", "150"],
        answer: "140"
    },
    {
        question: "A car travels 180 km in 3 hours. What is its average speed?",
        options: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"],
        answer: "60 km/h"
    },
    {
        question: "What is the value of 5³ - 4²?",
        options: ["99", "109", "119", "125"],
        answer: "109"
    },
    {
        question: "A number is increased by 25% and becomes 100. What was the original number?",
        options: ["70", "75", "80", "85"],
        answer: "80"
    }
];


// ===================================
// 2. QUIZ VARIABLES
// ===================================

let currentQuestionIndex = 0;
let userAnswers = [];
let timeLeft = 20 * 60;
let timerInterval;


// ===================================
// 3. HTML ELEMENTS
// ===================================

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-btn");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");


// ===================================
// 4. START QUIZ
// ===================================

function startQuiz() {

    currentQuestionIndex = 0;

    userAnswers = Array(questions.length).fill(null);

    timeLeft = 20 * 60;

    homeScreen.style.display = "none";
    resultsScreen.style.display = "none";
    quizScreen.style.display = "block";

    showQuestion();

    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(function () {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            finishQuiz();
        }

    }, 1000);
}


// ===================================
// 5. DISPLAY QUESTION
// ===================================

function showQuestion() {

    const question = questions[currentQuestionIndex];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    document.getElementById("question-text").textContent =
        question.question;

    const optionsContainer =
        document.getElementById("options-container");

    optionsContainer.innerHTML = "";

    question.options.forEach(function (option) {

        const button = document.createElement("button");

        button.textContent = option;

        if (userAnswers[currentQuestionIndex] === option) {
            button.classList.add("selected");
        }

        button.addEventListener("click", function () {

            userAnswers[currentQuestionIndex] = option;

            showQuestion();

        });

        optionsContainer.appendChild(button);

    });

    previousBtn.disabled = currentQuestionIndex === 0;

    nextBtn.disabled =
        currentQuestionIndex === questions.length - 1;
}


// ===================================
// 6. TIMER
// ===================================

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


// ===================================
// 7. FINISH QUIZ AND CALCULATE RESULTS
// ===================================

function finishQuiz() {

    clearInterval(timerInterval);

    quizScreen.style.display = "none";

    resultsScreen.style.display = "block";

    let correct = 0;

    let incorrect = 0;

    let unanswered = 0;

    questions.forEach(function (question, index) {

        if (userAnswers[index] === null) {

            unanswered++;

        } else if (userAnswers[index] === question.answer) {

            correct++;

        } else {

            incorrect++;

        }

    });

    const percentage = (correct / questions.length) * 100;

    document.getElementById("final-score").textContent =
        `Score: ${correct} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `Percentage: ${percentage.toFixed(1)}%`;

    document.getElementById("correct-count").textContent =
        `Correct answers: ${correct}`;

    document.getElementById("incorrect-count").textContent =
        `Incorrect answers: ${incorrect}`;

    document.getElementById("unanswered-count").textContent =
        `Unanswered questions: ${unanswered}`;
}


// ===================================
// 8. BUTTON EVENTS
// ===================================

startBtn.addEventListener("click", startQuiz);


previousBtn.addEventListener("click", function () {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;

        showQuestion();

    }

});


nextBtn.addEventListener("click", function () {

    if (currentQuestionIndex < questions.length - 1) {

        currentQuestionIndex++;

        showQuestion();

    }

});


submitBtn.addEventListener("click", finishQuiz);


restartBtn.addEventListener("click", function () {

    clearInterval(timerInterval);

    resultsScreen.style.display = "none";

    homeScreen.style.display = "block";

});
