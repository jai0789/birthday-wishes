const yesBtn = document.getElementById("yesBtn");
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const final = document.getElementById("final");
const music = document.getElementById("music");
const cutBtn = document.getElementById("cutBtn");

yesBtn.onclick = () => {
  intro.style.display = "none";
  main.classList.remove("hidden");
  music.play();
};

cutBtn.onclick = () => {
  main.style.display = "none";
  final.classList.remove("hidden");
};
