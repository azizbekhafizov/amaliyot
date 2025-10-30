// 🔹 Test savollari
const tests = [
  {
    question: "Media savodxonlik deganda nimani tushunasiz?",
    options: [
      "Axborotni tanqidiy tahlil qilish qobiliyati",
      "Internetda video ko‘rish",
      "Ijtimoiy tarmoqlarda ko‘p vaqt o‘tkazish",
      "Yangiliklar yozish"
    ],
    correct: 0
  },
  {
    question: "Soxta yangiliklarni qanday aniqlash mumkin?",
    options: [
      "Manbani tekshirish orqali",
      "Rasmga qarab baholash",
      "Kommentlar soniga qarab",
      "Trend bo‘lsa — haqiqat"
    ],
    correct: 0
  },
  {
    question: "Quyidagilardan qaysi biri ishonchli axborot manbasi?",
    options: [
      "Anonim Telegram kanal",
      "Rasmiy yangilik sayti",
      "Tanishning postlari",
      "Shaxsiy fikr"
    ],
    correct: 1
  }
];

// 🔹 Elementlar
const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultContainer = document.getElementById("resultContainer");
const testContainer = document.getElementById("testContainer");
const resultText = document.getElementById("resultText");
const progressText = document.getElementById("progressText");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const current = tests[currentQuestion];
  questionText.textContent = current.question;
  optionsDiv.innerHTML = "";
  nextBtn.disabled = true;

  current.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    optionsDiv.appendChild(btn);
  });

  progressText.textContent = `Savol ${currentQuestion + 1} / ${tests.length}`;
}

function selectAnswer(index) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => b.classList.remove("selected"));
  buttons[index].classList.add("selected");
  nextBtn.disabled = false;
  nextBtn.dataset.answer = index;
}

nextBtn.addEventListener("click", () => {
  const answerIndex = parseInt(nextBtn.dataset.answer);
  if (answerIndex === tests[currentQuestion].correct) score++;

  currentQuestion++;
  if (currentQuestion < tests.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  testContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  resultText.textContent = `Siz ${tests.length} ta savoldan ${score} tasiga to‘g‘ri javob berdingiz!`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  testContainer.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
