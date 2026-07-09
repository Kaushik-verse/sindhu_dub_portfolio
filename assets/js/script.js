/* ============================================
   PRELOADER
============================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const countEl = document.querySelector('.loader-count');
  let t = 0;
  const iv = setInterval(() => {
    t += 4;
    countEl.textContent = '00:' + String(Math.min(t,99)).padStart(2,'0');
    if (t >= 100) clearInterval(iv);
  }, 30);

  setTimeout(() => {
    loader.classList.add('is-done');
    document.body.classList.add('loaded');
    playIntro();
  }, 900);
});

function playIntro(){
  document.querySelectorAll('.hero .reveal-line, .hero .reveal-up').forEach((el, i) => {
    el.style.animationDelay = (i * 90) + 'ms';
    el.classList.add('is-visible');
  });
}

/* ============================================
   CUSTOM CURSOR
============================================ */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
const ringLabel = document.querySelector('.cursor-label');
let mx=0,my=0, rx=0, ry=0;

window.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx+'px'; dot.style.top = my+'px';
  document.documentElement.style.setProperty('--mx', mx+'px');
  document.documentElement.style.setProperty('--my', my+'px');
});

function raf(){
  rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
  ring.style.left = rx+'px'; ring.style.top = ry+'px';
  requestAnimationFrame(raf);
}
raf();

document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    const kind = el.getAttribute('data-cursor');
    if (kind === 'play'){ ring.classList.add('is-play'); ringLabel.textContent='Play'; }
    else { ring.classList.add('is-link'); }
  });
  el.addEventListener('mouseleave', () => {
    ring.classList.remove('is-play','is-link'); ringLabel.textContent='';
  });
});

/* ============================================
   NAV: scroll state + burger + smooth close
============================================ */
const siteNav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  siteNav.classList.toggle('scrolled', window.scrollY > 40);
});

const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
burger?.addEventListener('click', () => {
  document.body.classList.toggle('menu-open');
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { 
  document.body.classList.remove('menu-open'); 
}));

/* ============================================
   LIVE IST CLOCK
============================================ */
function updateClocks(){
  const now = new Date();
  const ist = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
  }).format(now);
  const text = ist + ' IST';
  const navClock = document.getElementById('navClock');
  const footerClock = document.getElementById('footerClock');
  if (navClock) navClock.textContent = text;
  if (footerClock) footerClock.textContent = text;
}
updateClocks();
/* ============================================
   BACKGROUND AUDIO (GLASS AND BREATH)
============================================ */
const bgMusic = document.getElementById('bgMusic');
const muteBtn = document.querySelector('.mute-btn');
let isBgPlaying = false;

if (muteBtn && bgMusic) {
  muteBtn.addEventListener('click', () => {
    if (isBgPlaying) {
      bgMusic.pause();
      muteBtn.style.color = 'var(--parchment-dim)';
      muteBtn.classList.remove('is-playing');
    } else {
      bgMusic.play();
      muteBtn.style.color = 'var(--gold)';
      muteBtn.classList.add('is-playing');
    }
    isBgPlaying = !isBgPlaying;
  });
}
setInterval(updateClocks, 1000);

/* ============================================
   SCROLL REVEAL & SIDE NAV ACTIVE STATE
============================================ */
const sideNavLinks = document.querySelectorAll('.side-nav .nav-dot');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Scroll reveal logic
    if (entry.isIntersecting){
      const items = entry.target.matches('.reveal-up,.reveal-line') ? [entry.target] : entry.target.querySelectorAll('.reveal-up, .reveal-line');
      (items.length ? items : [entry.target]).forEach((el,i) => {
        setTimeout(() => el.classList.add('is-visible'), i*70);
      });
      // Don't unobserve sections if we want to track active state, but we unobserve reveal elements
      if(!entry.target.classList.contains('section') && entry.target.id !== 'hero') {
         io.unobserve(entry.target);
      }
    }
    
    // Side nav active state logic
    if (entry.isIntersecting && (entry.target.classList.contains('section') || entry.target.id === 'hero')) {
      const id = entry.target.getAttribute('id');
      sideNavLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });
}, { threshold: 0.3 });

// Observe sections for active state tracking
document.querySelectorAll('#hero, .section').forEach(el => io.observe(el));

// Observe individual reveal items
document.querySelectorAll('.reveal-up, .reveal-line').forEach(el => {
  if(!el.closest('.section') && el.id !== 'hero') {
    io.observe(el);
  }
});


/* ============================================
   HERO WAVEFORM (ambient canvas)
============================================ */
const waveCanvas = document.getElementById('waveCanvas');
if (waveCanvas){
  const ctx = waveCanvas.getContext('2d');
  function resizeWave(){
    waveCanvas.width = waveCanvas.clientWidth * devicePixelRatio;
    waveCanvas.height = waveCanvas.clientHeight * devicePixelRatio;
  }
  resizeWave();
  window.addEventListener('resize', resizeWave);

  const bars = 90;
  let phase = 0;
  function drawWave(){
    const w = waveCanvas.width, h = waveCanvas.height;
    ctx.clearRect(0,0,w,h);
    const gap = w / bars;
    for (let i=0; i<bars; i++){
      const n = Math.sin(i*0.35 + phase) * 0.5 + Math.sin(i*0.12 + phase*1.6) * 0.5;
      const amp = (Math.abs(n) * 0.75 + 0.06) * h * 0.42;
      ctx.fillStyle = i % 5 === 0 ? '#c9a24b' : 'rgba(243,236,224,0.35)';
      ctx.fillRect(i*gap, h/2 - amp/2, gap*0.45, amp);
    }
    phase += 0.045;
    requestAnimationFrame(drawWave);
  }
  drawWave();
}

/* ============================================
   AUDIO PLAYERS (custom waveform + play/pause)
============================================ */
document.querySelectorAll('[data-player]').forEach(item => {
  const audio = item.querySelector('audio');
  const btn = item.querySelector('[data-play]');
  const iconPlay = btn.querySelector('.icon-play');
  const iconPause = btn.querySelector('.icon-pause');
  const waveCv = item.querySelector('[data-wave]');
  const curEl = item.querySelector('[data-current]');
  const totalEl = item.querySelector('[data-total]');
  const wctx = waveCv.getContext('2d');

  let loaded = false;
  let barsData = [];
  const barCount = 64;

  function genStaticBars(){
    barsData = Array.from({length:barCount}, (_,i) => 0.25 + Math.random()*0.75);
  }
  genStaticBars();

  function resizeCv(){
    waveCv.width = waveCv.clientWidth * devicePixelRatio;
    waveCv.height = waveCv.clientHeight * devicePixelRatio;
    renderBars();
  }

  function fmt(t){
    if (!isFinite(t)) return '0:00';
    const m = Math.floor(t/60), s = Math.floor(t%60);
    return m + ':' + String(s).padStart(2,'0');
  }

  function renderBars(){
    const w = waveCv.width, h = waveCv.height;
    wctx.clearRect(0,0,w,h);
    const gap = w / barCount;
    const progress = audio.duration ? audio.currentTime / audio.duration : 0;
    barsData.forEach((v,i) => {
      const amp = v * h * 0.85;
      const played = i / barCount < progress;
      wctx.fillStyle = played ? '#c9a24b' : 'rgba(243,236,224,0.28)';
      wctx.fillRect(i*gap, (h-amp)/2, gap*0.55, amp);
    });
  }

  window.addEventListener('resize', resizeCv);
  resizeCv();

  waveCv.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const rect = waveCv.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  });

  audio.addEventListener('loadedmetadata', () => {
    totalEl.textContent = fmt(audio.duration);
    renderBars();
  });
  audio.addEventListener('timeupdate', () => {
    curEl.textContent = fmt(audio.currentTime);
    renderBars();
  });
  audio.addEventListener('ended', () => {
    btn.classList.remove('is-playing');
    iconPlay.hidden = false; iconPause.hidden = true;
  });

  btn.addEventListener('click', () => {
    if (!loaded){
      const src = audio.getAttribute('data-src');
      audio.src = src;
      loaded = true;
    }
    // pause all other players
    document.querySelectorAll('[data-player] audio').forEach(a => { if (a !== audio) a.pause(); });
    document.querySelectorAll('[data-player] .play-btn').forEach(b => { if (b !== btn){ b.classList.remove('is-playing'); b.querySelector('.icon-play').hidden=false; b.querySelector('.icon-pause').hidden=true; } });

    if (audio.paused){
      audio.play().catch(() => {
        // sample file not yet uploaded — visually indicate rather than break
        btn.classList.add('is-playing');
        iconPlay.hidden = true; iconPause.hidden = false;
        setTimeout(() => { btn.classList.remove('is-playing'); iconPlay.hidden=false; iconPause.hidden=true; }, 1200);
      });
      btn.classList.add('is-playing');
      iconPlay.hidden = true; iconPause.hidden = false;
    } else {
      audio.pause();
      btn.classList.remove('is-playing');
      iconPlay.hidden = false; iconPause.hidden = true;
    }
  });
});

/* ============================================
   BACK TO TOP
============================================ */
document.getElementById('backTop')?.addEventListener('click', () => {
  window.scrollTo({ top:0, behavior:'smooth' });
});
