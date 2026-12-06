const inputEl = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const resetBtn = document.getElementById("reset-btn");
const msgEl = document.getElementById("msg");
const historyEl = document.getElementById("history");

let secret = "";
let attempts = 0;
let gameOver = false;

function generateSecret() {
  const digits = ["0","1","2","3","4","5","6","7","8","9"];
  for (let i = digits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  return digits.slice(0, 4).join("");
}

function initGame() {
  secret = generateSecret();
  attempts = 0;
  gameOver = false;
  inputEl.value = "";
  msgEl.textContent = "";
  msgEl.className = "msg";
  historyEl.innerHTML = "";
  inputEl.focus();
}

function checkAB(guess, target) {
  let a = 0;
  let b = 0;
  for (let i = 0; i < 4; i++) {
    if (guess[i] === target[i]) {
      a++;
    } else if (target.includes(guess[i])) {
      b++;
    }
  }
  return `${a}A${b}B`;
}

function handleGuess() {
  if (gameOver) return;
  const guess = inputEl.value.trim();

  if (!/^\d{4}$/.test(guess)) {
    msgEl.textContent = "請輸入剛好 4 位數字！";
    return;
  }
  if (new Set(guess).size !== 4) {
    msgEl.textContent = "4 位數字不能重複！";
    return;
  }

  attempts++;
  msgEl.textContent = "";
  const result = checkAB(guess, secret);

  const li = document.createElement("li");
  li.innerHTML = `<span>第 ${attempts} 次：<strong>${guess}</strong></span><strong>${result}</strong>`;
  historyEl.prepend(li);
  inputEl.value = "";

  if (result === "4A0B") {
    gameOver = true;
    msgEl.textContent = `恭喜答對！總共猜了 ${attempts} 次！`;
    msgEl.className = "msg ok";
  }
}

guessBtn.addEventListener("click", handleGuess);
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});
resetBtn.addEventListener("click", initGame);

initGame();