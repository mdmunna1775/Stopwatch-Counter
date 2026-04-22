let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  document.getElementById("time").innerText = h + ":" + m + ":" + s;
}

function start() {
  if (timer !== null) return;

  timer = setInterval(() => {
    seconds++;

    if (seconds == 60) {
      seconds = 0;
      minutes++;
    }

    if (minutes == 60) {
      minutes = 0;
      hours++;
    }

    updateDisplay();
  }, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}

function startCounter() {
  let count1 = 0;
  let count2 = 0;
  let count3 = 0;

  let interval = setInterval(() => {
    if (count1 <= 100) {
      document.getElementById("box1").innerText = count1;
      count1++;
    }

    if (count2 <= 200) {
      document.getElementById("box2").innerText = count2;
      count2++;
    }

    if (count3 <= 300) {
      document.getElementById("box3").innerText = count3;
      count3++;
    }

    if (count1 > 100 && count2 > 200 && count3 > 300) {
      clearInterval(interval);
    }

  }, 20);
}