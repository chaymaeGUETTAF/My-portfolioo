// SCROLL TO CONTACT
function scrollToContact() {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}

// MESSAGE
function sendMessage() {
  alert("Message envoyé 😄");
}

// NAVBAR EFFECT ON SCROLL
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// SCROLL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

const elements = document.querySelectorAll("section, .card");

elements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

// TYPING EFFECT
const text = "Web Developer 💻";
let i = 0;

function typing() {
  if (i < text.length) {
    document.querySelector(".hero-text p").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}

document.querySelector(".hero-text p").innerHTML = "";
typing();
// LOADER
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// CUSTOM CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// PARTICLES EFFECT
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3,
    speedX: Math.random() - 0.5,
    speedY: Math.random() - 0.5
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

// RESIZE FIX
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});