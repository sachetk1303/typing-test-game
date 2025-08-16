const quoteDisplay = document.getElementById("quote");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");

let time = 60;
let timer;
let quote = "";
let correctChars = 0;
let totalTyped = 0;

async function getRandomQuote() {
  try {
    const response = await fetch('https://api.quotable.io/random?minLength=120');
    const data = await response.json();
    return data.content;
  } catch (e) {
    const quotes = [
      "The quick brown fox jumps over the lazy dog. Practice makes perfect. Typing games help improve speed and accuracy.",
      "JavaScript makes web pages interactive and dynamic. Consistent effort pays off in the long run, especially when learning new skills.",
      "Typing speed tests are a fun way to improve your keyboard skills and challenge yourself to get better every day."
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }
}

async function renderQuote() {
  quote = await getRandomQuote();
  quoteDisplay.innerHTML = "";
  quote.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteDisplay.appendChild(span);
  });
  input.value = "";
}

window.addEventListener("DOMContentLoaded", renderQuote);

function startGame() {
  time = 60;
  correctChars = 0;
  totalTyped = 0;
  input.value = "";
  input.disabled = false;
  input.focus();
  renderQuote();
  timeDisplay.textContent = time;
  wpmDisplay.textContent = 0;
  accuracyDisplay.textContent = 0;

  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  time--;
  timeDisplay.textContent = time;
  if (time === 0) {
    clearInterval(timer);
    input.disabled = true;
    const userInput = input.value;
    if (userInput === quote) {
      alert("🎉 You typed the quote correctly!");
    } else {
      alert("⏰ Time's up! Try again.");
    }
  }
}

input.addEventListener("input", () => {
  const arrayQuote = quoteDisplay.querySelectorAll("span");
  const arrayValue = input.value.split("");

  totalTyped++;
  let correctCount = 0;

  arrayQuote.forEach((charSpan, index) => {
    const typedChar = arrayValue[index];
    if (typedChar == null) {
      charSpan.classList.remove("correct", "incorrect");
    } else if (typedChar === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
      correctCount++;
    } else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");
    }
  });

  correctChars = correctCount;
  const accuracy = Math.round((correctChars / totalTyped) * 100);
  accuracyDisplay.textContent = accuracy > 0 ? accuracy : 0;

  const userWords = input.value.trim().split(/\s+/);
  const quoteWords = quote.trim().split(/\s+/);
  let correctWords = 0;
  for (let i = 0; i < userWords.length; i++) {
    if (userWords[i] === quoteWords[i]) correctWords++;
  }
  const elapsedTime = 60 - time;
  const wpm = elapsedTime > 0 ? Math.round((correctWords / elapsedTime) * 60) : 0;
  wpmDisplay.textContent = wpm;
});

startBtn.addEventListener("click", startGame);

function stopGame() {
  clearInterval(timer);
  input.disabled = true;
  alert("⏹️ Game stopped.");
}

stopBtn.addEventListener("click", stopGame);
