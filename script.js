
let timeInMinutes = 60; 
const timerElement1 = document.getElementById("timer1");
const message1 = document.getElementById("message1");

function updateTimer1() {
  let hours = Math.floor(timeInMinutes / 60);
  let minutes = timeInMinutes % 60;

  timerElement1.textContent =
    `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:00`;

  if (timeInMinutes === 30) {
    message1.textContent = "Залишилось менше половини часу!";
  }

  if (timeInMinutes > 0) {
    timeInMinutes--;
  } else {
    clearInterval(timerInterval1);
  }
}

updateTimer1();
const timerInterval1 = setInterval(updateTimer1, 60000); 

let timeInMs = 30000; 
const timerElement2 = document.getElementById("timer2");
const startBtn = document.getElementById("startBtn");

function updateTimer2() {
  let seconds = Math.floor(timeInMs / 1000);
  let milliseconds = timeInMs % 1000;

  timerElement2.textContent =
    `${seconds}.${milliseconds.toString().padStart(3, "0")} c`;

  if (seconds <= 10) {
    timerElement2.classList.add("blink");
  }

  if (timeInMs > 0) {
    timeInMs -= 1;
  } else {
    clearInterval(timerInterval2);
    timerElement2.textContent = "Час вийшов!";
    startBtn.disabled = false;
  }
}

const timerInterval2 = setInterval(updateTimer2, 1); 