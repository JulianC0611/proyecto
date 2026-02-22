let questions = [];
let currentQuestion = 0;
let score = 0;


fetch("../data/preguntas.json")
  .then(response => response.json())
  .then(data => {
    questions = data.questions;
    loadQuestion();
  })
  .catch(error => {
    console.error("Error cargando el archivo JSON:", error);
  });

function loadQuestion() {
  document.getElementById("result").textContent = "";
  document.getElementById("next-btn").style.display = "none";

  if (currentQuestion < questions.length) {
    const question = questions[currentQuestion];
    document.getElementById("code-block").textContent = question.code;
  }
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;

  if (selected === correct) {
    score++;
    document.getElementById("result").textContent = "¡Correcto!";
    document.getElementById("result").style.color = "green";
  } else {
    document.getElementById("result").textContent = `Incorrecto. Era ${correct}.`;
    document.getElementById("result").style.color = "red";
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    document.getElementById("next-btn").style.display = "inline-block";
  } else {
    document.getElementById("code-block").textContent = "Quiz finalizado";
    document.getElementById("result").textContent =
      `Tu puntaje fue ${score} de ${questions.length}`;
    document.getElementById("next-btn").style.display = "none";
  }
}

function nextQuestion() {
  loadQuestion();
}