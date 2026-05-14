const timer = document.querySelector(".remainig_time");
function getNewYear() {
  const currentYear = new Date().getFullYear();

  const NewYear = new Date(currentYear + 1, 0, 1);
  return NewYear;
}

getNewYear();

const nextNewYear = getNewYear();
const now = new Date();

const difference = nextNewYear - now;

console.log(difference);

setInterval(() => {
  const now = new Date();

  const difference = nextNewYear - now;
  const days = Math.floor(difference / 1000 / 60 / 60 / 24);
  const hours = Math.floor(difference / 1000 / 60 / 60 / 24) % 24;
  const minutes = Math.floor(difference / 1000 / 60) % 60;
  const seconds = Math.floor(difference / 1000) % 60;

  timer.textContent = "${days} days, ${hours} : ${minutes} : ${seconds}";

  if (difference <= 0) {
    timer.textContent = `congrutuletions`;
  }
}, 1000);

const days = Math.floor(difference / 1000 / 60 / 60 / 24);
const hours = Math.floor(difference / 1000 / 60 / 60 / 24) % 24;
const minutes = Math.floor(difference / 1000 / 60) % 60;
const seconds = Math.floor(difference / 1000) % 60;

timer.textContent = "${days} days, ${hours} : ${minutes} : ${seconds}";
