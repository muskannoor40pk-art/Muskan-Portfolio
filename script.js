
const header = document.getElementById("header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("active");
  navLinks.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const tiltCard = document.getElementById("tiltCard");
const visual = document.querySelector(".hero-visual");
if (window.matchMedia("(pointer:fine)").matches) {
  visual.addEventListener("mousemove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
  });
  visual.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

const glow = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: Math.min(55, Math.floor(window.innerWidth / 24)) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.2,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12
  }));
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(178, 143, 255, 0.35)";
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
resizeCanvas();
animateParticles();
window.addEventListener("resize", resizeCanvas);

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get("name");
  const email = data.get("email");
  const subject = data.get("subject");
  const message = data.get("message");
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  window.location.href = `mailto:muskannoor40pk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress bar
const progress = document.querySelector(".progress-bar");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / max) * 100}%`;
});

// Typing effect
const typing = document.getElementById("typing");
const roles = ["Frontend Developer", "Web Developer", "n8n Automation Builder"];
let role = 0, letter = 0, deleting = false;
function typeRole() {
  letter += deleting ? -1 : 1;
  typing.textContent = roles[role].slice(0, letter) + "|";
  let delay = deleting ? 40 : 90;
  if (!deleting && letter === roles[role].length) { deleting = true; delay = 1500; }
  else if (deleting && letter === 0) { deleting = false; role = (role + 1) % roles.length; }
  setTimeout(typeRole, delay);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) typeRole();
// Social icons (hero + contact)
const SOCIALS = [
  ["LinkedIn", "https://www.linkedin.com/in/muskan-noor-663253439/", "fa-brands fa-linkedin-in", "#0a66c2"],
  ["GitHub", "https://github.com/muskannoor40pk-art", "fa-brands fa-github", "#8b5cf6"],
  ["WhatsApp", "https://web.whatsapp.com/", "fa-brands fa-whatsapp", "#25d366"],
  ["Email", "mailto:muskannoor40pk@gmail.com", "fa-solid fa-envelope", "#ea4335"],
  ["Upwork", "https://www.upwork.com/freelancers/~01d2890db587ed3b5e", "fa-brands fa-upwork", "#14a800"],
  ["Fiverr", "https://www.fiverr.com/nadia_writes_99", "text:fi", "#1dbf73"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61595977192360", "fa-brands fa-facebook-f", "#1877f2"],
  ["Instagram", "https://www.instagram.com/deve.loperpk/", "fa-brands fa-instagram", "#e1306c"],
  ["TikTok", "https://www.tiktok.com/@muskannoor.official440", "fa-brands fa-tiktok", "#fe2c55"]
];
document.querySelectorAll(".socials").forEach((box) => {
  box.innerHTML = SOCIALS.map(([name, url, icon, color]) => {
    const inner = icon.startsWith("text:") ? `<b>${icon.slice(5)}</b>` : `<i class="${icon}"></i>`;
    return `<a href="${url}" target="_blank" rel="noopener" aria-label="${name}" title="${name}" style="--c:${color}">${inner}</a>`;
  }).join("");
});