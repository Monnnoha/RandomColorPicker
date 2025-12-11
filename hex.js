// hex.js
const colors = ["green", "red", "rgba(133,122,200)", "#f15025", "#f1f5f8", "#2ecc71", "#3498db", "#9b59b6", "#e74c3c", "#f39c12"];
const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click", function () {
  const randomNumber = getRandomNumber();
  const chosen = colors[randomNumber];
  document.body.style.backgroundColor = chosen;
  color.textContent = chosen;
});

function getRandomNumber() {
  return Math.floor(Math.random() * colors.length);
}
