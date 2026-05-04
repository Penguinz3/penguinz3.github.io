const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
const magneticItems = document.querySelectorAll(".magnetic");
const tiltCards = document.querySelectorAll(".tilt-card:not(.project-card)");
const stage = document.querySelector(".stage");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (dot) {
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  }

  if (stage) {
    const sx = (e.clientX / window.innerWidth - 0.5) * 16;
    const sy = (e.clientY / window.innerHeight - 0.5) * 16;
    stage.style.setProperty("--sx", `${sx}px`);
    stage.style.setProperty("--sy", `${sy}px`);
  }
});

function moveCursor() {
  ringX += (mouseX - ringX) * 0.32;
  ringY += (mouseY - ringY) * 0.32;

  if (ring) {
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
  }

  requestAnimationFrame(moveCursor);
}

moveCursor();

magneticItems.forEach((item) => {
  item.addEventListener("mouseenter", () => ring?.classList.add("active"));
  item.addEventListener("mouseleave", () => {
    ring?.classList.remove("active");
    item.style.transform = "translate3d(0,0,0)";
  });

  item.addEventListener("mousemove", (e) => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate3d(${x * 0.18}px, ${y * 0.18}px, 0)`;
  });
});

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((y / rect.height) - 0.5) * -12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  });
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("in-view");
  });
}, { threshold: 0.14 });

reveals.forEach(el => observer.observe(el));
