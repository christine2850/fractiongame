// Automatically shuffle bubbles on load
window.addEventListener("DOMContentLoaded", () => {
  const zone = document.getElementById("bubble-zone");
  const bubblesArray = Array.from(zone.children);

  // Fisher-Yates Shuffle
  for (let i = bubblesArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    zone.appendChild(bubblesArray[j]);
  }
});

const bubbles = document.querySelectorAll(".bubble");
const houses = document.querySelectorAll(".house-wrapper");
let solved = 0;

bubbles.forEach((b) => {
  b.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("den", b.dataset.den);
    e.dataTransfer.setData("text", b.innerText);
    e.dataTransfer.setData("id", b.id);
  });
});

houses.forEach((h) => {
  h.addEventListener("dragover", (e) => e.preventDefault());
  h.addEventListener("drop", (e) => {
    e.preventDefault();
    const den = e.dataTransfer.getData("den");
    const text = e.dataTransfer.getData("text");
    const id = e.dataTransfer.getData("id");
    const houseBody = h.querySelector(".house");

    if (den === h.dataset.family) {
      document.getElementById(id).style.visibility = "hidden";
      const win = h.querySelector(".window");
      const item = document.createElement("div");
      item.style.cssText =
        "background:white; padding:10px; border-radius:10px; font-size:2rem; font-weight:bold; box-shadow: 2px 2px 5px rgba(0,0,0,0.2);";
      item.innerText = text;
      win.appendChild(item);

      solved++;
      if (solved === 5) triggerZoomWin();
    } else {
      houseBody.classList.add("error-shake");
      setTimeout(() => houseBody.classList.remove("error-shake"), 300);
    }
  });
});

function triggerZoomWin() {
  document.body.classList.add("white-bg-active");
  document.getElementById("game-title").classList.add("hide-element");
  document.getElementById("bubble-zone").classList.add("hide-element");

  const neighborhood = document.getElementById("neighborhood");
  neighborhood.classList.add("zoom-active");

  setTimeout(() => {
    initConfetti();
    document.getElementById("congrats-banner").classList.remove("hidden");
  }, 1200);
}

// CONFETTI ENGINE
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function initConfetti() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 15 + 5,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      v: Math.random() * 4 + 4,
    });
  }
  render();
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.y += p.v;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });
  requestAnimationFrame(render);
}

// --- NEW FEATURE: PRESS ENTER TO RESTART ---
window.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    location.reload();
  }
});
