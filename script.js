// Quiz questions array (Nigerian Music Industry Edition)
const quizData = [
  {
    question: "Who is known as the 'African Giant' in Nigerian music?",
    options: ["Burna Boy", "Wizkid", "Davido", "Olamide"],
    answer: "Burna Boy"
  },
  {
    question: "Which Nigerian artist won a Grammy Award in 2021?",
    options: ["Tiwa Savage", "Burna Boy", "Wizkid", "Yemi Alade"],
    answer: "Burna Boy"
  },
  {
    question: "Which song by Wizkid became a global hit in collaboration with Drake?",
    options: ["Ojuelegba", "Soco", "Come Closer", "One Dance"],
    answer: "One Dance"
  },
  {
    question: "What is Davido’s record label called?",
    options: ["DMW", "Starboy", "YBNL", "Mavin"],
    answer: "DMW"
  },
  {
    question: "Who is the founder of Mavin Records?",
    options: ["Don Jazzy", "D'banj", "P-Square", "2Baba"],
    answer: "Don Jazzy"
  }
];

let currentQuestion = 0;
let score = 0;

// Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");

// Load the first question
loadQuestion();

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.disabled = true;

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectAnswer(option));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = quizData[currentQuestion].answer;
  if (selected === correct) {
    feedbackEl.textContent = "✅ Correct!";
    score++;
  } else {
    feedbackEl.textContent = `❌ Wrong! The correct answer was ${correct}.`;
  }
  scoreEl.textContent = `Score: ${score}`;
  nextBtn.disabled = false;

  // disable options after answer
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
});

function endQuiz() {
  questionEl.textContent = "Quiz Finished!";
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";
  scoreEl.textContent = `🎉 Final Score: ${score} / ${quizData.length}`;
}
