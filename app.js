const startButton = document.getElementById('start-btn');
const restartButton = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const scoreElement = document.getElementById('score');
const timeLeftElement = document.getElementById('time-left');
const progressFill = document.getElementById('progress-fill');
const finalScoreElement = document.getElementById('final-score');
const totalQuestionsElement = document.getElementById('total-questions');
const resultMessageElement = document.getElementById('result-message');

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

function startGame() {
    startScreen.classList.add('hidden');
    startScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    resultScreen.classList.remove('active');
    quizScreen.classList.remove('hidden');
    quizScreen.classList.add('active');
    
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.innerText = score;
    
    questions.sort(() => Math.random() - 0.5);
    
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(questions[currentQuestionIndex]);
    startTimer();
    updateProgressBar();
}

function showQuestion(question) {
    questionText.innerText = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn', 'answer-btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timeLeftElement.innerText = timeLeft;
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    
    if (correct) {
        score += 10 + Math.ceil(timeLeft / 2); // Bonus points for speed
        scoreElement.innerText = score;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('wrong');
        // Show correct answer
        Array.from(answerButtonsElement.children).forEach(button => {
            if (button.dataset.correct === "true") {
                button.classList.add('correct');
            }
        });
    }

    // Disable all buttons
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
    });

    clearInterval(timerInterval);

    // Wait a bit then go to next
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            setNextQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftElement.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Time out - treat as wrong
            Array.from(answerButtonsElement.children).forEach(button => {
                button.disabled = true;
                if (button.dataset.correct === "true") {
                    button.classList.add('correct');
                }
            });
            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    setNextQuestion();
                } else {
                    endGame();
                }
            }, 1500);
        }
    }, 1000);
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
}

function endGame() {
    quizScreen.classList.add('hidden');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');
    
    finalScoreElement.innerText = score;
    totalQuestionsElement.innerText = `Questions: ${questions.length}`;
    
    if (score > 100) {
        resultMessageElement.innerText = "World Class! 🏆";
    } else if (score > 50) {
        resultMessageElement.innerText = "Solid Performance! ⚽";
    } else {
        resultMessageElement.innerText = "Back to Training! 🏃";
    }
}
