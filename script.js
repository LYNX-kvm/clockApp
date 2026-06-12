// --- State ---
let totalSeconds = 0; // how many seconds are left
let timerInterval = null; // holds the setInterval so we can stop it

// --- Grab elements from the HTML ---
const boxes = document.querySelectorAll(".timeBox p"); // [minutes-box, seconds-box]
const minutesBox = boxes[0];
const secondsBox = boxes[1];

const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

// --- Helper: pad a number to 2 digits, e.g. 5 → "05" ---
function pad(n) {
  return String(n).padStart(2, "0");
}

// --- Update the two display boxes ---
function updateDisplay(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  minutesBox.textContent = pad(m);
  secondsBox.textContent = pad(s);
}

// --- Tick: called every second while running ---
function tick() {
  if (totalSeconds <= 0) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = "Start";
    updateDisplay(0);
    return;
  }
  totalSeconds--;
  updateDisplay(totalSeconds);
}

// --- Start / Pause button ---
startBtn.addEventListener("click", function () {
  // If already running → pause
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = "Resume";
    return;
  }

  // If not running, read the inputs (only on a fresh start, not resume)
  if (startBtn.textContent === "Start") {
    const m = parseInt(minutesInput.value) || 0;
    const s = parseInt(secondsInput.value) || 0;
    totalSeconds = m * 60 + s;
  }

  if (totalSeconds <= 0) return; // nothing to count down

  startBtn.textContent = "Pause";
  timerInterval = setInterval(tick, 1000);
});

// --- Reset button ---
resetBtn.addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;
  startBtn.textContent = "Start";

  const m = parseInt(minutesInput.value) || 0;
  const s = parseInt(secondsInput.value) || 0;
  totalSeconds = m * 60 + s;
  updateDisplay(totalSeconds);
});

// Live-preview the inputs while typing
minutesInput.addEventListener("input", function () {
  if (timerInterval === null) {
    // only update display when not running
    const m = parseInt(minutesInput.value) || 0;
    const s = parseInt(secondsInput.value) || 0;
    totalSeconds = m * 60 + s;
    updateDisplay(totalSeconds);
  }
});
secondsInput.addEventListener("input", function () {
  if (timerInterval === null) {
    const m = parseInt(minutesInput.value) || 0;
    const s = parseInt(secondsInput.value) || 0;
    totalSeconds = m * 60 + s;
    updateDisplay(totalSeconds);
  }
});
