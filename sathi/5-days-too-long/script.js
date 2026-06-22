// ══════════════════════════════════════════════
// ✨ Tonight Date — Interactive Ask Script
// ══════════════════════════════════════════════

// ── Background particle canvas ──
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
resizeBgCanvas();
window.addEventListener('resize', resizeBgCanvas);

const particles = [];
const particleCount = window.innerWidth < 768 ? 30 : 60;

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * bgCanvas.width;
    this.y = Math.random() * bgCanvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.hue = Math.random() * 60 + 260; // purple-pink range
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > bgCanvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > bgCanvas.height) this.speedY *= -1;
  }
  draw() {
    bgCtx.beginPath();
    bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    bgCtx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.opacity})`;
    bgCtx.fill();
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  // Draw connections (reduced distance on mobile)
  const connDist = window.innerWidth < 768 ? 80 : 120;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < connDist) {
        bgCtx.beginPath();
        bgCtx.moveTo(particles[i].x, particles[i].y);
        bgCtx.lineTo(particles[j].x, particles[j].y);
        bgCtx.strokeStyle = `rgba(168, 85, 247, ${0.1 * (1 - dist / connDist)})`;
        bgCtx.lineWidth = 0.5;
        bgCtx.stroke();
      }
    }
  }
  requestAnimationFrame(animateBg);
}
animateBg();

// ── Screen transitions ──
const screens = document.querySelectorAll('.screen');
let currentScreen = 0;
let isTransitioning = false;

function goToScreen(index) {
  if (isTransitioning) return;
  isTransitioning = true;

  screens[currentScreen].classList.remove('active');
  screens[currentScreen].classList.add('exit-up');
  
  setTimeout(() => {
    screens[index].classList.add('active');
    currentScreen = index;
    isTransitioning = false;
  }, 350);
}

// Navigation buttons
document.getElementById('next-1').addEventListener('click', () => goToScreen(1));
document.getElementById('next-2').addEventListener('click', () => goToScreen(2));
document.getElementById('next-3').addEventListener('click', () => goToScreen(3));

// ── The "No" button fun ──
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const noCounterText = document.getElementById('no-counter-text');

let noAttempts = 0;
const noResponses = [
  "Haha nice try 😏",
  "The button is shy... like you 🫣",
  "It's running away faster than your excuses 🏃‍♀️💨",
  "Okay I think the universe is telling you something 🌌",
  "Last chance to catch it... or just say yes? 👉👈",
  "It's gone now. Only yes exists 💅✨",
];

function handleNo(e) {
  e.preventDefault();
  noAttempts++;
  
  if (noAttempts <= 3) {
    // Button runs away
    btnNo.classList.add('running');
    const padding = 30;
    const safeBottom = 40; // avoid home indicator area on iPhones
    const maxX = window.innerWidth - btnNo.offsetWidth - padding;
    const maxY = window.innerHeight - btnNo.offsetHeight - padding - safeBottom;
    btnNo.style.left = Math.max(padding, Math.random() * maxX) + 'px';
    btnNo.style.top = Math.max(padding, Math.random() * maxY) + 'px';
    noCounterText.textContent = noResponses[noAttempts - 1];
  } else if (noAttempts <= 5) {
    // Button gets smaller
    const scale = 1 - (noAttempts - 3) * 0.3;
    btnNo.style.transform = `scale(${scale})`;
    const padding = 30;
    const safeBottom = 40;
    const maxX = window.innerWidth - btnNo.offsetWidth - padding;
    const maxY = window.innerHeight - btnNo.offsetHeight - padding - safeBottom;
    btnNo.style.left = Math.max(padding, Math.random() * maxX) + 'px';
    btnNo.style.top = Math.max(padding, Math.random() * maxY) + 'px';
    noCounterText.textContent = noResponses[Math.min(noAttempts - 1, noResponses.length - 1)];
  } else {
    // Button disappears
    btnNo.classList.add('shrinking');
    noCounterText.textContent = noResponses[noResponses.length - 1];
    setTimeout(() => {
      btnNo.style.display = 'none';
    }, 400);
  }

  // Make yes button grow bigger each time
  const yesScale = 1 + noAttempts * 0.05;
  btnYes.style.transform = `scale(${yesScale})`;
}

// Desktop hover + click
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (!isTouchDevice) {
  btnNo.addEventListener('mouseenter', handleNo);
  btnNo.addEventListener('click', (e) => {
    handleNo(e);
  });
} else {
  // Mobile: only use touchstart to avoid double-fire
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleNo(e);
  }, { passive: false });
}

// ── YES button — launch celebration ──
btnYes.addEventListener('click', () => {
  goToScreen(4);
  setTimeout(launchCelebration, 400);
});

// ── Celebration effects ──
function launchCelebration() {
  launchConfetti();
  launchEmojiBurst();
  
  // Haptic feedback on mobile
  if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]);
}

// Confetti canvas
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = [];
  const colors = ['#ec4899', '#a855f7', '#6366f1', '#fbbf24', '#f59e0b', '#34d399', '#f472b6', '#818cf8'];
  const confettiCount = window.innerWidth < 768 ? 80 : 150;

  for (let i = 0; i < confettiCount; i++) {
    confetti.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 1) * 20 - 5,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      gravity: 0.3 + Math.random() * 0.2,
      opacity: 1,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    confetti.forEach(c => {
      c.x += c.vx;
      c.y += c.vy;
      c.vy += c.gravity;
      c.vx *= 0.99;
      c.rotation += c.rotSpeed;
      c.opacity -= 0.003;

      if (c.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rotation * Math.PI) / 180);
        ctx.globalAlpha = c.opacity;
        ctx.fillStyle = c.color;

        if (c.shape === 'rect') {
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, c.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (alive) requestAnimationFrame(animateConfetti);
  }

  animateConfetti();

  // Multiple bursts
  setTimeout(() => {
    for (let i = 0; i < 50; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: -20,
        vx: (Math.random() - 0.5) * 5,
        vy: Math.random() * 3 + 2,
        size: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8,
        gravity: 0.2,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }
  }, 1000);
}

// Emoji burst from center
function launchEmojiBurst() {
  const container = document.getElementById('emoji-burst');
  const emojis = ['💕', '🎉', '💖', '✨', '🥳', '💜', '🌟', '💗', '🎊', '🦋', '💐', '🌙'];
  const burstCount = window.innerWidth < 768 ? 15 : 25;

  for (let i = 0; i < burstCount; i++) {
    setTimeout(() => {
      const emoji = document.createElement('span');
      emoji.className = 'burst-emoji';
      emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      
      const angle = (Math.PI * 2 * i) / burstCount;
      const distance = 100 + Math.random() * 200;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      
      emoji.style.left = '50%';
      emoji.style.top = '50%';
      emoji.style.setProperty('--tx', tx + 'px');
      emoji.style.setProperty('--ty', ty + 'px');
      emoji.style.animation = `burstOut 2s ease forwards`;
      emoji.style.transform = `translate(${tx}px, ${ty}px)`;
      
      container.appendChild(emoji);
      setTimeout(() => emoji.remove(), 2000);
    }, i * 60);
  }

  // Continuous sparkle
  const sparkleInterval = setInterval(() => {
    const emoji = document.createElement('span');
    emoji.className = 'burst-emoji';
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * 100 + '%';
    emoji.style.top = Math.random() * 100 + '%';
    emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    emoji.style.animation = 'burstOut 3s ease forwards';
    container.appendChild(emoji);
    setTimeout(() => emoji.remove(), 3000);
  }, 300);

  // Stop after 8 seconds
  setTimeout(() => clearInterval(sparkleInterval), 8000);
}

// ── Typewriter effect for first screen ──
const typeEl = document.getElementById('type-1');
const typeText = typeEl.textContent;
typeEl.textContent = '';
let charIndex = 0;

setTimeout(() => {
  const typeInterval = setInterval(() => {
    if (charIndex < typeText.length) {
      typeEl.textContent += typeText[charIndex];
      charIndex++;
    } else {
      clearInterval(typeInterval);
      // Remove blinking cursor after typing done
      setTimeout(() => typeEl.classList.add('done'), 600);
    }
  }, 40);
}, 800);
