const quizData = [
    {
        question: "What does 'let' declare in JavaScript?",
        options: ["A constant value","A changeable variable","A function","An array"],
        correct: 1
    },
    {
        question: "Which is the strict equality operator?",
        options: ["==","===","=","!="],
        correct: 1
    },
    {
        question: "What is the purpose of a for loop?",
        options: ["To declare variables","To repeat code a set number of times","To handle events","To style elements"],
        correct: 1
    },
    {
        question: "How do you select an element by ID in the DOM?",
        options: ["querySelector","getElementById","createElement","appendChild"],
        correct: 1
    },
    {
        question: "Which function is used to parse a string into an integer?",
        options: ["parseFloat()", "parseInt()", "Number()", "String()"],
        correct: 1
    },
    {
        question: "What will '2' + 2 return in JavaScript?",
        options: ["4", "'22'", "NaN", "undefined"],
        correct: 1
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Number", "Float", "Boolean"],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["// for single-line, /* */ for multi-line", "#", "<!-- -->", "%"],
        correct: 0
    },
    {
        question: "How do you write an arrow function in JavaScript?",
        options: ["function => {}", "() => {}", "=> function ()", "() -> {}"],
        correct: 1
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0
    },
    {
        question: "Which statement is used to stop a loop in JavaScript?",
        options: ["exit", "stop", "break", "return"],
        correct: 2
    },
    {
        question: "What keyword is used to define a constant variable in JavaScript?",
        options: ["var", "let", "const", "static"],
        correct: 2 
    },
    {
        question: "Which built-in method is used to convert a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "parseJSON()", "objectify()"],
        correct: 1 
    },
    {
        question: "Which of the following statements about JavaScript arrays is TRUE?",
        options: ["Arrays can only store numbers", "Arrays in JavaScript can hold multiple data types","Arrays cannot be modified after creation", "Arrays are always fixed in size"],
        correct: 1
    },
    {
        question: "What will be the output of typeof null in JavaScript?",
        options: ["null", "object", "undefined", "string"],
        correct: 1 
    }
];

let currentQuestion= 0;
let score= 0;
let totalQuestions= quizData.length;
let selectedAnswer= -1;
let timerInterval; //For per-question timer
let timeLeft= 30; //30 sec per question
let highScore= localStorage.getItem('jsQuizHighScore') || 0;

//Utility: Update progress bar
function updateProgress(){
    const progress = ((currentQuestion +1)/ totalQuestions) * 100;
    document.getElementById('progress-fill').style.width= progress + '%';
    document.getElementById('current-q').textContent= currentQuestion + 1;
    document.getElementById('total-q').textContent= totalQuestions;
}

//Extension: Start timer for each question
function startTimer(){
    timeLeft= 30;
    document.getElementById('timer-container').style.display= 'block';
    document.getElementById('timer-text').textContent= timeLeft;
    document.getElementById('timer-fill').style.width= '100%';

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer-text').textContent= timeLeft;
        document.getElementById('timer-fill').style.width= (timeLeft/30 *100) + '%';

        if (timeLeft <= 0){
            clearInterval(timerInterval)
            nextQuestion(); //Auto-advance on timeout
        }
    }, 1000);
}

//Extension: Clear timer
function clearTimer(){
    if (timerInterval){
        clearInterval(timerInterval);
        document.getElementById('timer-container').style.display= 'none';
    }
}

function loadQuestion(){
    try{
        const q= quizData[currentQuestion];
        if (!q) throw new Error('No question data');

        document.getElementById('question').textContent= q.question;
        const optionsDiv= document.getElementById('options');
        optionsDiv.innerHTML= '';
        
        q.options.forEach((option, index) => {
            const btn= document.createElement('button');
            btn.textContent= option;
            btn.classList.add('option');
            btn.setAttribute('aria-label', `Option: ${option}`);
            btn.onclick= () => selectOption(index);
            optionsDiv.appendChild(btn);
        });

    document.getElementById('next-btn').style.display= 'none';
    updateProgress();
    startTimer(); //Extension: Timer Starts
} catch(error){
    console.error('Error loading question:', error);
    document.getElementById('question').innerHTML= '<p style="color: red;">Error loading question. Check console.</p>';
}
}

function selectOption(index){
    if (selectedAnswer !== -1) return; //Prevent multiple selections

    selectedAnswer= index;
    clearTimer(); //Stop timer on answer

    const options= document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.disabled= true; //Disable after selection
        opt.classList.remove('correct','incorrect');

        if (i === quizData[currentQuestion].correct){
            opt.classList.add('correct');
        } else if (i === index && index !== quizData[currentQuestion].correct){
            opt.classList.add('incorrect');
        }
    });

    document.getElementById('next-btn').style.display= 'block';
}
function nextQuestion(){
    if (selectedAnswer === quizData[currentQuestion].correct){
        score++;
    }

    currentQuestion++;
    selectedAnswer= -1;

    if (currentQuestion < totalQuestions){
        loadQuestion();
    }else{
        showScore();
    }
}

function showScore(){
    clearTimer();
    document.getElementById('question-container').style.display= 'none';
    document.getElementById('score-container').style.display= 'block';

    const percentage = Math.round((score / totalQuestions)* 100);
    document.getElementById('score-circle-text').textContent= score;
    document.getElementById('total-score').textContent= totalQuestions;

    //Confetti Addition
    if (percentage === 100){
        confetti({
            particleCount: 150,
            spread: 90,
            origin: {y:0.6}
        })
    }

    let feedback = '';
    if (percentage >= 80) feedback = "Excellent work!🔥  You're a true JavaScript pro — your understanding really shines.";
    else if (percentage >=60) feedback = "Good job!💪 You have a solid grasp of JavaScript. A bit more practice will make you even better.";
    else feedback= "Nice effort!✨ Review the key topics and try again — every attempt sharpens your skills.";
    document.getElementById('feedback').textContent= feedback;

    //Extension: High Score
    if (score > highScore){
        highScore= score;
        localStorage.setItem('jsQuizHighScore', highScore);
        document.getElementById('high-score').style.display= 'block';
        document.getElementById('high-score-val').textContent= highScore;
    }
}

function restartQuiz(){
    currentQuestion = 0;
    score = 0;
    selectedAnswer = -1;

    //Added Extension: Randomizes Questions
    quizData.sort(() => Math.random() - 0.5);

    document.getElementById('question-container').style.display= 'block';
    document.getElementById('score-container').style.display= 'none';
    document.getElementById('high-score').style.display= 'none';

    //resets options and timer
    document.getElementById('options').innerHTML = '';
    clearTimer();

    loadQuestion();
}
//Initialize on page load
document.addEventListener('DOMContentLoaded', loadQuestion);


