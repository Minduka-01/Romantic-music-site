const music = document.getElementById("music");
const btn = document.getElementById("playBtn");

btn.addEventListener("click", () => {
  music.volume = 0.4;
  music.play();
  btn.innerText = "💞 Playing...";
  btn.disabled = true;
});