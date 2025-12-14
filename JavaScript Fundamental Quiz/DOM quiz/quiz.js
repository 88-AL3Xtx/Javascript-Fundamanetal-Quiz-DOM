// We start off with an array of questions wihtin two objects, and a nested array of answers, targeting the object answers.

const questions = [
    {
        question: 'How many legs does a dog have',
        answers: [
            { text: '8', correct: false},
            { text: '4', correct: true},
            { text: '1', correct: false},
            { text: '9', correct: false},
        ]
    },
    {
        question: 'who is the king of the jungle!',
        answers: [
            { text: 'Lion', correct: true},
            { text: "Zebra", correct: false},
            { text: "Girrafe", correct: false},
            { text: "Elephant", correct: false},
        ]
    },
    {
        question: 'who has the power to serve and protect?',
        answers: [
            { text: 'paintor', correct: false},
            { text: "Cheff", correct: false},
            { text: "Actor", correct: false},
            { text: "Police", correct: true},
        ]
    },
    {
        question: 'which is the smallest Continent in the world!',
        answers: [
            { text: 'Asia', correct: false},
            { text: "Australia", correct: true},
            { text: "Antartica", correct: false},
            { text: "Africa", correct: false},
        ]
    },

];

// In here, we basically linked the elements we want to target in our HTML to Javascript and change its outcomes.

const questionElement = document.getElementById("question-container");
const optionsButton = document.getElementById("options_container");
// Clicking the Next button
const nextButton = document.getElementById("next-button");


// Now, whenever we will start the quiz, the question number and the score number will be changing, so
// We will be creating variables to store the question index and score. for the question variable I'll use "startOfQuestion", and score as variable "score".

let startOfQuestion = 0;
let score = 0;


// So when we start the quiz, it will play the rolls inside the function startQuiz!
// 1) Its going to reset the "the startOfQuestion" to zero including the "score".
// 2) We added the ".innerHTML = 'Next' " because In the END whenever the quiz is over, we will change
//    the text to restart to start the quiz again. Therefore, it will change to "play again".
// 3) We will add showQuestions(), so that it will display and show the questions. As we move forward.
function startQuiz(){
    startOfQuestion = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestions();
};


function showQuestions(){
    resetState(); // ---> This will reset the previus question and answer


    let currentQuestion = questions[startOfQuestion]; // 1) So at first, created the variable currentQuestion which is assigned to the questions array alongside each question number.
    let questionNumber = startOfQuestion + 1; // 2) Next, we added the variable questionNumber, which will simbolyce the question number along side a "+ 1" which will increment each time a question is answer. The question number will change as we move forward a question at a time.
    questionElement.innerHTML =  questionNumber + ") " + currentQuestion.question; // 3) we are going to add the following question index aka number per question, with each question showned in the obejct array.

    currentQuestion.answers.forEach(answer => {   // ----- So, for each answer choice, it will loop through the each question and higlight the obejct answers and go through its inner array.
        const button = document.createElement("button"); // ----> This will then create a button element where we are going to store each questions and its text inside.
        button.innerHTML = answer.text; // -----------> So the element created will link everything and show everything to the html file by applying innerHTML. - This will add "answers" and "text" of each question.
        button.classList.add("btn");  // ------------------> This will add the CSS class of .btn to the button element.
        optionsButton.appendChild(button); // ------------------> This will link the options button to the Button I've created to be showned in the HTML.
        if(answer.correct){
            button.dataset.correct = answer.correct;  // So this will eventually assigned the value of answer.correct to a new data-correct attribute. So if the User choices the correct answer, the code will automatically higlihted as
            // <button data-correct="true"> random choice </button> Basically saying thats its indeed correct.
        }

        button.addEventListener('click', selectAnswer);  // ---> As the user makes the answer choice, this will play the next roll of function, following the answer choice selected.

    });
};


function resetState(){
    nextButton.style.display = "none";
    while(optionsButton.firstChild){  // So, supposed it has a child element and we have to remove that!
        optionsButton.removeChild(optionsButton.firstChild); // So it will remove all the previous answers
    }
}


function selectAnswer(s){

    const selectedBtn = s.target;  // ----> This will point out dirrectly to that exact item that the user physically clicked.
    const isCorrect = selectedBtn.dataset.correct === "true";  // ---> the variable created isCorrect will now target the "dataset.correct", in the showQuestion function to see if its indeed true.
    if(isCorrect){
        selectedBtn.classList.add("correct");  // If its correct aka true, it will then display the class of correct. Aswell as the score to increment by 1.
        score++;
    } else {
        selectedBtn.classList.add("incorrect");  // If its not true, the class of "incorrrect" will run.
    }

    // Basically for this part, the code steps outside from the the avobe code and targets the children aka HTML tags in the html file.
    Array.from(optionsButton.children).forEach(button => {  // --> So the Array.from, will loop and target all the "optionsButton-children" aka the element tags.
        if(button.dataset.correct === "true"){  // ---> And forEach button, it will run a conditional statement targeting its dataset-correct Attribute.
            button.classList.add("correct");
        }
        button.disabled = true;  // ---> After it selects a buttton, it will higlight its color either right or wrong and disabled the rest buttons from pressing them.
    });

    nextButton.style.display = "block"; // ---> The next button will appear after everything above is executed.

};

// This function will display the score after it goes through each question.
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}


// This will display the next question as it increments and aswell as show you the score if all questions are met and answered.
function handleNextButton(){
    startOfQuestion++;
    if( startOfQuestion < questions.length){
        showQuestions();
    } else {
        showScore();
    }
}

// As we click next after each question, it will either handle the next question or start the quiz all over again.
nextButton.addEventListener('click', ()=> {
    if ( startOfQuestion < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
