
const grid = document.getElementById("numberGrid");
const timerText = document.getElementById("timer");
const scoreText = document.getElementById("score");
const targetText = document.getElementById("target");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 30;
let target = 7;
let gameActive = false;
let timerInterval;

function randomNumber() {
  return Math.floor(Math.random() * 20) + 1;
}

function createBoard() {
  grid.innerHTML = "";

  let numbers = [];

  for (let i = 0; i < 24; i++) {
    numbers.push(randomNumber());
  }

  let position = Math.floor(Math.random() * 25);
  numbers.splice(position, 0, target);

  numbers.forEach(num => {
    const btn = document.createElement("button");

    btn.className = "number";
    btn.textContent = num;

    btn.addEventListener("click", () => {
      if (!gameActive) return;

      if (num === target) {
        score++;
        scoreText.textContent = score;

        message.textContent = "Correct! Amazing! 🎉";

        target = randomNumber();
        targetText.textContent = target;

        createBoard();

      } else {
        message.textContent = "Oops! Find the correct number 💗";
      }
    });

    grid.appendChild(btn);
  });
}

function startGame() {
  clearInterval(timerInterval);

  score = 0;
  timeLeft = 30;
  target = randomNumber();
  gameActive = true;

  scoreText.textContent = score;
  timerText.textContent = "30s";
  targetText.textContent = target;
  message.textContent = "Find the number quickly! 💕";

  startBtn.textContent = "Game Running...";
  startBtn.disabled = true;

  createBoard();

  timerInterval = setInterval(() => {
    timeLeft--;

    timerText.textContent = timeLeft + "s";

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timerInterval);
  gameActive = false;

  timerText.textContent = "0s";
  message.textContent = `Time Up! Your final score is ${score} 🎉`;

  grid.querySelectorAll("button").forEach(btn => {
    btn.disabled = true;
  });

  startBtn.textContent = "Play Again 🔄";
  startBtn.disabled = false;
}

startBtn.addEventListener("click", startGame);

createBoard();
