// Typing intro effect for the hero prompt line
const cmdText = "whoami";
const typedEl = document.getElementById('typed-cmd');
const revealEl = document.getElementById('hero-reveal');

function typeCommand() {
  if (!typedEl) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    typedEl.textContent = cmdText;
    revealEl.classList.add('shown');
    return;
  }

  let i = 0;
  const interval = setInterval(() => {
    typedEl.textContent = cmdText.slice(0, i + 1);
    i++;
    if (i === cmdText.length) {
      clearInterval(interval);
      setTimeout(() => revealEl.classList.add('shown'), 250);
    }
  }, 90);
}

document.addEventListener('DOMContentLoaded', typeCommand);

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
