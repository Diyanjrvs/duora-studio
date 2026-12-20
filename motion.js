const art = document.querySelector('svg');
for (let i = 0; i < 42; i++) {
  const ring = document.createElementNS(art.namespaceURI, 'ellipse');
  ring.setAttribute('rx', 165 - i);
  ring.setAttribute('ry', 46 + i);
  ring.style.setProperty('--tilt', (i * 3 - 60) + 'deg');
  ring.style.animationDelay = (-i / 12) + 's';
  art.append(ring);
}
const pause = document.querySelector('button');
pause.onclick = () => {
  const paused = pause.getAttribute('aria-pressed') !== 'true';
  pause.setAttribute('aria-pressed', String(paused));
  art.classList.toggle('paused', paused);
};
