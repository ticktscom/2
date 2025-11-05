const bg = document.getElementById('bgImage');
const clickImg = document.getElementById('clickImage');
let revealed = false;

// Reveal the second image only when clicking the lower half of the screen
document.addEventListener('pointerdown', (e) => {
  if (e.clientY > window.innerHeight / 2) {
    revealed = !revealed;
    clickImg.style.visibility = revealed ? 'visible' : 'hidden';
    bg.style.visibility = revealed ? 'hidden' : 'visible';
  }
}, { passive: true });