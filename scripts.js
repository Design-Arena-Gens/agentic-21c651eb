const tunnel = document.querySelector('.tunnel');
const card = document.querySelector('.portrait-card');
const rings = document.querySelectorAll('.tunnel-ring');
const shine = document.querySelector('.shine');

let animationFrame;

const lerp = (start, end, t) => start + (end - start) * t;
const state = { x: 0.5, y: 0.5 };
const target = { x: 0.5, y: 0.5 };

card.addEventListener('pointermove', (event) => {
  const rect = card.getBoundingClientRect();
  target.x = (event.clientX - rect.left) / rect.width;
  target.y = (event.clientY - rect.top) / rect.height;
  startLoop();
});

card.addEventListener('pointerleave', () => {
  target.x = 0.5;
  target.y = 0.5;
  startLoop();
});

function startLoop() {
  if (!animationFrame) {
    animationFrame = requestAnimationFrame(update);
  }
}

function update() {
  state.x = lerp(state.x, target.x, 0.08);
  state.y = lerp(state.y, target.y, 0.08);

  const angle = (state.x - 0.5) * 18;
  const vertical = (state.y - 0.5) * 12;

  tunnel.style.transform = `perspective(800px) rotateY(${angle}deg) rotateX(${vertical}deg)`;
  rings.forEach((ring, index) => {
    const depth = index * 10;
    ring.style.transform = `translateZ(${depth}px) scale(${1 + state.x * 0.04})`;
    ring.style.opacity = (0.35 + index * 0.12 + state.y * 0.15).toFixed(2);
  });

  const shineX = lerp(-12, 12, state.x);
  const shineY = lerp(-6, 6, state.y);
  shine.style.transform = `translate(${shineX}px, ${shineY}px)`;
  shine.style.opacity = lerp(0.4, 0.85, Math.abs(state.x - 0.5) + Math.abs(state.y - 0.5));

  const dx = Math.abs(state.x - target.x);
  const dy = Math.abs(state.y - target.y);
  if (dx < 0.001 && dy < 0.001) {
    animationFrame = null;
    return;
  }

  animationFrame = requestAnimationFrame(update);
}

startLoop();
