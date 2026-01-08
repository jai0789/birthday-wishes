document.addEventListener("DOMContentLoaded", () => {

  const dark = document.getElementById("dark");
  const intro = document.getElementById("intro");
  const question = document.getElementById("question");
  const main = document.getElementById("main");
  const final = document.getElementById("final");
  const music = document.getElementById("music");

  document.getElementById("lightBtn").onclick = () => {
    dark.classList.add("light-on");
    intro.classList.add("hidden");

    setTimeout(() => {
      question.classList.remove("hidden");
    }, 1500);
  };

  document.getElementById("yesBtn").onclick = () => {
    question.classList.add("hidden");
    main.classList.remove("hidden");
    music.play(); // USER CLICK = AUTOPLAY FIX
  };

  document.getElementById("noBtn").onclick = () => {
    alert("No worries 😊 You can see it anytime!");
  };

  document.getElementById("cake").onclick = () => {
    main.classList.add("hidden");
    final.classList.remove("hidden");
  };

});
