// Footer year + colophon revision date
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('rev-date').textContent = new Date().toISOString().slice(0, 10);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------
// Scroll reveal for cards
// ---------------------------------------------
const cards = document.querySelectorAll('.schematic-card, .project-card');

if (prefersReduced || !('IntersectionObserver' in window)) {
  cards.forEach(el => el.classList.add('in-view'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(el => revealObserver.observe(el));
}

// ---------------------------------------------
// 3D tilt on hover (fine-pointer, motion-friendly devices only)
// ---------------------------------------------
const canTilt = !prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (canTilt) {
  const maxTilt = 7;
  cards.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transition = 'transform 0.08s linear';
      el.style.transform =
        `translateY(0) perspective(900px) rotateX(${(-py * maxTilt).toFixed(2)}deg) ` +
        `rotateY(${(px * maxTilt).toFixed(2)}deg) scale(1.015)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease';
      el.style.transform = '';
    });
  });
}

// ---------------------------------------------
// Entrance gate — a book that opens on click,
// carrying "Love Story" (Indila) with it
// ---------------------------------------------
const gate = document.getElementById('entrance-gate');
const gateEnter = document.getElementById('gate-enter');
const gateSkip = document.getElementById('gate-skip');
const musicPlayer = document.getElementById('music-player');
const musicEmbed = document.getElementById('music-embed');

document.documentElement.classList.add('gate-active');
if (gateEnter) gateEnter.focus();

let ytApiReady = false;
let wantsAutoplay = false;
let playerBuilt = false;

function loadYouTubeApi() {
  if (document.getElementById('yt-iframe-api')) return;
  const tag = document.createElement('script');
  tag.id = 'yt-iframe-api';
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
}

// Called automatically by the YouTube IFrame API once it has loaded
window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
  if (wantsAutoplay) buildPlayer(true);
};

function buildPlayer(autoplay) {
  if (playerBuilt || !musicEmbed || typeof YT === 'undefined') return;
  playerBuilt = true;
  new YT.Player(musicEmbed, {
    width: '260',
    height: '146',
    videoId: 'DF3XjEhJ40Y', // Indila — "Love Story" (Official Music Video)
    playerVars: {
      autoplay: autoplay ? 1 : 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
    },
  });
}

function revealMusicCard() {
  if (!musicPlayer) return;
  musicPlayer.hidden = false;
  requestAnimationFrame(() => musicPlayer.classList.add('show'));
}

function closeGate() {
  if (!gate) return;
  gate.classList.add('is-open');
  document.documentElement.classList.remove('gate-active');

  window.setTimeout(() => {
    gate.classList.add('is-hidden');
    gate.setAttribute('aria-hidden', 'true');
  }, prefersReduced ? 0 : 1600);

  const heroHeading = document.querySelector('.hero h1');
  if (heroHeading) {
    heroHeading.setAttribute('tabindex', '-1');
    heroHeading.focus({ preventScroll: true });
  }
}

function openWithMusic() {
  wantsAutoplay = true;
  if (ytApiReady) {
    buildPlayer(true);
  }
  revealMusicCard();
  closeGate();
}

function openWithoutMusic() {
  closeGate();
}

if (gateEnter) gateEnter.addEventListener('click', openWithMusic);
if (gateSkip) gateSkip.addEventListener('click', openWithoutMusic);

loadYouTubeApi();
