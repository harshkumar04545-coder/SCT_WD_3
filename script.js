const quizData = [
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "Which tag is used for the largest heading in HTML?",
    options: ["<h6>", "<h1>", "<heading>", "<head>"],
    answer: "<h1>"
  },
  {
    question: "CSS stands for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Styled System", "Colorful Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    answer: "New Delhi"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  selectedOption = null;
  let currentQuestion = quizData[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach(option => {
    let button = document.createElement("button");
    button.classList.add("option");
    button.textContent = option;
    button.addEventListener("click", () => selectOption(button, option));
    optionsEl.appendChild(button);
  });
}

function selectOption(button, option) {
  document.querySelectorAll(".option").forEach(btn => btn.classList.remove("selected"));
  button.classList.add("selected");
  selectedOption = option;
}

nextBtn.addEventListener("click", () => {
  if (!selectedOption) {
    alert("Please select an answer!");
    return;
  }

  if (selectedOption === quizData[currentQuestionIndex].answer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.textContent = `🎉 You scored ${score} out of ${quizData.length}`;
}

loadQuestion();
