const slides = Array.from(document.querySelectorAll('.slide'));
const indicator = document.getElementById('indicator');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const fsBtn = document.getElementById('fs');

let current = 0;
const total = slides.length;

function pad(n) { return String(n).padStart(2, '0'); }

slides.forEach((slide, index) => {
  const label = `${pad(index + 1)} / ${pad(total)}`;
  const headPage = slide.querySelector('.head__page');
  const footerPage = slide.querySelector('.footer__page');
  if (headPage) headPage.textContent = label;
  if (footerPage) footerPage.textContent = label;
});

function show(idx) {
  idx = Math.max(0, Math.min(total - 1, idx));
  slides.forEach((s, i) => {
    s.style.display = i === idx ? 'flex' : 'none';
  });
  current = idx;
  indicator.textContent = `${pad(current + 1)} / ${pad(total)}`;
  history.replaceState(null, '', `#${current + 1}`);
}

prevBtn.addEventListener('click', () => show(current - 1));
nextBtn.addEventListener('click', () => show(current + 1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    show(current + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    show(current - 1);
  } else if (e.key === 'Home') {
    show(0);
  } else if (e.key === 'End') {
    show(total - 1);
  } else if (e.key === 'f' || e.key === 'F') {
    toggleFullscreen();
  }
});

fsBtn.addEventListener('click', toggleFullscreen);

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

const initialSlide = Number.parseInt(location.hash.slice(1), 10);
show(Number.isFinite(initialSlide) ? initialSlide - 1 : 0);