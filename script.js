// Task 4: Store quiz questions and answers in an array of objects
const quizData = [
    {
        question: "Which keyword is used to declare a variable in modern JavaScript?",
        options: ["var", "let", "dim", "int"],
        correctAnswer: "let"
    },
    {
        question: "In Python, which data structure is enclosed in curly braces {}?",
        options: ["List", "Tuple", "Dictionary", "Array"],
        correctAnswer: "Dictionary"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which of the following is NOT a JavaScript framework/library?",
        options: ["React", "Django", "Vue", "Angular"],
        correctAnswer: "Django"
    }
];

// Variables to track quiz state
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const introSection = document.getElementById('intro-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const scoreDisplay = document.getElementById('score-display');
const totalDisplay = document.getElementById('total-questions');
const feedbackMessage = document.getElementById('feedback-message');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', loadNextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Functions
function startQuiz() {
    introSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    // Reset state for the new question
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;

    // Create buttons for options dynamically
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(button, currentQuestion.correctAnswer));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedButton, correctAnswer) {
    const isCorrect = selectedButton.innerText === correctAnswer;

    // Prevent clicking multiple options
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        // Highlight the correct answer
        allOptions.forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    nextBtn.classList.remove('hidden');
}

function loadNextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Task 5: Result Display
function showResults() {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');

    scoreDisplay.innerText = score;
    totalDisplay.innerText = quizData.length;

    // Dynamic feedback message based on score
    const percentage = (score / quizData.length) * 100;
    if (percentage === 100) {
        feedbackMessage.innerText = "Excellent! Perfect score.";
        feedbackMessage.style.color = "#2ecc71";
    } else if (percentage >= 50) {
        feedbackMessage.innerText = "Good job! You passed.";
        feedbackMessage.style.color = "#f39c12";
    } else {
        feedbackMessage.innerText = "Try Again. Better luck next time!";
        feedbackMessage.style.color = "#e74c3c";
    }
}

// Task 6 (Bonus): Restart Quiz Feature
function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    resultSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    loadQuestion();
}