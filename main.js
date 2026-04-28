let start = document.querySelector(".timer-play");
let stop = document.querySelector(".timer-pause");
let reset = document.querySelector(".timer-stop");
let timer = document.querySelector(".timer");
let seconds = 0;
let minutes = 0;
let hours = 0;
let interval = null;
start.addEventListener("click", function () {
  start.style.display = "none";
  stop.style.display = "flex";
  if (interval !== null) {
    return;
  }
  return (interval = setInterval(function () {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
        hours++;
        if (hours === 24) {
          hours = 0;
        }
      }
    }
    timer.textContent = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }, 100));
});

stop.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
  stop.style.display = "none";
  start.style.display = "flex";
});
reset.addEventListener("click", function () {
  clearInterval(interval);
  seconds = 0;
  minutes = 0;
  hours = 0;
  timer.textContent = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  start.style.display = "flex";
  stop.style.display = "none";
});
