const quizData = [
    {
        question: "Which language runs in a web browser?",
        a: "Java",
        b: "C",
        c: "Python",
        d: "JavaScript",
        correct: "d",
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Cascading Simple Sheets",
        d: "Cars SUVs Sailboats",
        correct: "b",
    },
    {
        question: "What does HTML stand for?",
        a: "Hypertext Markup Language",
        b: "Hypertext Markdown Language",
        c: "Hyperloop Machine Language",
        d: "Helicopters Terminals Motorboats Lamborginis",
        correct: "a",
    },
    {
        question: "What year was JavaScript launched?",
        a: "1996",
        b: "1995",
        c: "1994",
        d: "None of the above",
        correct: "b",
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        a: "<a>",
        b: "<href>",
        c: "<link>",
        d: "<url>",
        correct: "a",
    },
    {
        question: "Which HTML tag is used to insert an image?",
        a: "<image>",
        b: "<img>",
        c: "<pic>",
        d: "<src>",
        correct: "b",
    },
    {
        question: "Which attribute is used to provide a URL in an anchor tag?",
        a: "src",
        b: "url",
        c: "href",
        d: "link",
        correct: "c",
    },
    {
        question: "Which HTML tag is used to create a line break?",
        a: "<lb>",
        b: "<break>",
        c: "<br>",
        d: "<ln>",
        correct: "c",
    },
    {
        question: "Which tag is used to define the largest heading?",
        a: "<h3>",
        b: "<h1>",
        c: "<head>",
        d: "<heading>",
        correct: "b",
    },
    {
        question: "Which tag is used to create an ordered list?",
        a: "<ul>",
        b: "<list>",
        c: "<ol>",
        d: "<order>",
        correct: "c",
    },
    {
        question: "Which HTML element is used to display a table row?",
        a: "<td>",
        b: "<tr>",
        c: "<th>",
        d: "<row>",
        correct: "b",
    },
    {
        question: "Which HTML attribute specifies alternative text for an image?",
        a: "src",
        b: "alt",
        c: "title",
        d: "desc",
        correct: "b",
    },
    {
        question: "Which HTML tag is used for a horizontal line?",
        a: "<line>",
        b: "<hr>",
        c: "<border>",
        d: "<breakline>",
        correct: "b",
    },
    {
        question: "Which HTML attribute is used to set inline CSS?",
        a: "class",
        b: "style",
        c: "design",
        d: "css",
        correct: "b",
    },
    {
        question: "Which tag is used to define a paragraph?",
        a: "<para>",
        b: "<text>",
        c: "<p>",
        d: "<pg>",
        correct: "c",
    }
    
];
const quiz = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const answerEls = document.querySelectorAll('.answer');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');


const counterEl = document.getElementById('counter'); 

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
    deselectAnswers();
    

    const currentQuizData = quizData[currentQuiz];

    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;

    if (counterEl) {
        counterEl.innerText = "Question" + (currentQuiz + 1) + " of " + quizData.length;
    }
}

function deselectAnswers() {
    answerEls.forEach(function(answerEl) {
        answerEl.checked = false;
    });
}


function getSelected() {
    let answer = null;
    answerEls.forEach(function(answerEl) {
        if (answerEl.checked) {
            answer = answerEl.id;   
        }
    });
    return answer;
}


loadQuiz();


submitBtn.addEventListener('click', function () {
    const answer = getSelected();

    if (!answer) {
        alert("Please select an answer before submitting.");
        return;
    }


    if (answer === quizData[currentQuiz].correct) {
        score++;
    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        const totalQuestions = quizData.length;
        const scorePercentage = Math.round((score / totalQuestions) * 100);
        let resultMessage = '';

        if (scorePercentage === 100) {
            resultMessage = '🥳 Phenomenal! A perfect score!';
        } else if (scorePercentage >= 75) {
            resultMessage = '👏 Great job! You have a strong grasp of the material.';
        } else if (scorePercentage >= 50) {
            resultMessage = '👍 Good effort! Keep practicing to improve.';
        } else {
            resultMessage = '💡 Time to study up! You can do better next time.';
        }

  
        quiz.innerHTML = `
            <h2>Quiz Finished!</h2>
            <h3>Your Score: ${score}/${totalQuestions}</h3>
            <h1>${scorePercentage}%</h1>
            <p>${resultMessage}</p>
            <button onclick="location.reload()">Retry Quiz</button>
        `;
    }
});