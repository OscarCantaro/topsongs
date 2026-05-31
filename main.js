/* ============================================
   OSCAR — TOP SONGS 2025
   main.js
   ============================================ */

/* ── TRACKS DATA ── */
const tracks = [
  {
    rank: 1,
    title: "Wonderwall - Remastered",
    artist: "Oasis",
    preview: "https://p.scdn.co/mp3-preview/20284474537394c92c98e543b21efe174ff2599d.mp3",
    url: "https://open.spotify.com/track/5qqabIl2vWzo9ApSC317sa",
    accent: "var(--teal)"
  },
  {
    rank: 2,
    title: "Don't Speak",
    artist: "No Doubt",
    preview: "https://p.scdn.co/mp3-preview/7a931688bc452843a89fbd4d83fe2986a95c182e.mp3",
    url: "https://open.spotify.com/track/6Je1gHbioKpHSOL9bGKMUt",
    accent: "var(--pink)"
  },
  {
    rank: 3,
    title: "Teenage Dirtbag",
    artist: "Wheatus",
    preview: "https://p.scdn.co/mp3-preview/c5fcaf1d5684a65cbb2ba343f19ccdc328721d54.mp3",
    url: "https://open.spotify.com/track/25FTMokYEbEWHEdss5JLZS",
    accent: "var(--yellow)"
  },
  {
    rank: 4,
    title: "Lovefool",
    artist: "The Cardigans",
    preview: "https://p.scdn.co/mp3-preview/bf8d6ccbe2e1ee3c8c2504ac9d5b6e62d22f8d90.mp3",
    url: "https://open.spotify.com/track/0r0pCyMDa7oMNfSNnkCmXG",
    accent: "var(--purple)"
  },
  {
    rank: 5,
    title: "What's My Age Again?",
    artist: "blink-182",
    preview: "https://p.scdn.co/mp3-preview/3ca4e25f40c29ffbc34bb5eaafd2a56fe8151cce.mp3",
    url: "https://open.spotify.com/track/0uLr5P9OuLDKxVqVilJmFM",
    accent: "var(--cyan)"
  },
  {
    rank: 6,
    title: "Californication",
    artist: "Red Hot Chili Peppers",
    preview: "https://p.scdn.co/mp3-preview/0fd595c5b63db10f4a99683f8248ea5d13700683.mp3",
    url: "https://open.spotify.com/track/48UPSzbZjgc449aqz8bxox",
    accent: "var(--teal)"
  },
  {
    rank: 7,
    title: "What's Up?",
    artist: "4 Non Blondes",
    preview: "https://p.scdn.co/mp3-preview/3e60b4b0c5a0320f8fb5153dce064e3772f6ba05.mp3",
    url: "https://open.spotify.com/track/1geDfNd2aONhI6HfLsb9Bk",
    accent: "var(--pink)"
  },
  {
    rank: 8,
    title: "Coffee & TV",
    artist: "Blur",
    preview: "https://p.scdn.co/mp3-preview/ee9014df72f64be9d707045a6469a07a58c1c1cf.mp3",
    url: "https://open.spotify.com/track/5eSllZgRWCIJsDTAqFRwQw",
    accent: "var(--yellow)"
  },
  {
    rank: 9,
    title: "Dreams",
    artist: "The Cranberries",
    preview: "https://p.scdn.co/mp3-preview/d86ba906286ba03579d5541b501c89fccd054a29.mp3",
    url: "https://open.spotify.com/track/2J8xeXaGojJxfwlgcXISez",
    accent: "var(--purple)"
  },
  {
    rank: 10,
    title: "Butterfly",
    artist: "Crazy Town",
    preview: "https://p.scdn.co/mp3-preview/9d3bbc954641720af57379d0ef40a9e3dd807335.mp3",
    url: "https://open.spotify.com/track/4BggEwLhGfrbrl7JBhC8EC",
    accent: "var(--cyan)"
  }
];

/* ── HERO FX — STARS ── */
function buildStars() {
  const container = document.getElementById('stars');
  const colors = ['#fff', '#00FFCC', '#FFE600', '#FF2D78', '#9B00FF', '#00E5FF'];

  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'star';
    const sz = Math.random() * 3 + 1;
    el.style.cssText = `
      width: ${sz}px;
      height: ${sz}px;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      --d: ${(Math.random() * 3 + 1).toFixed(1)}s;
      --delay: -${(Math.random() * 3).toFixed(1)}s;
    `;
    container.appendChild(el);
  }
}

/* ── HERO FX — ORBS ── */
function buildOrbs() {
  const container = document.getElementById('orbsLayer');
  const orbData = [
    { x: 15, y: 20, sz: 180, c: 'rgba(155,0,255,0.18)',  d: 7,  od: 0 },
    { x: 75, y: 15, sz: 220, c: 'rgba(0,255,204,0.12)',  d: 9,  od: 2 },
    { x: 50, y: 70, sz: 260, c: 'rgba(255,45,120,0.10)', d: 8,  od: 1 },
    { x: 85, y: 65, sz: 140, c: 'rgba(255,230,0,0.09)',  d: 6,  od: 3 },
    { x: 10, y: 75, sz: 160, c: 'rgba(0,229,255,0.10)',  d: 11, od: 4 }
  ];

  orbData.forEach(o => {
    const el = document.createElement('div');
    el.className = 'orb';
    el.style.cssText = `
      position: absolute;
      left: ${o.x}%;
      top: ${o.y}%;
      width: ${o.sz}px;
      height: ${o.sz}px;
      background: ${o.c};
      margin-left: -${o.sz / 2}px;
      margin-top: -${o.sz / 2}px;
      border-radius: 50%;
      filter: blur(40px);
      --of: ${o.d}s;
      --od: ${o.od}s;
      animation: orbFloat ${o.d}s ease-in-out infinite ${o.od}s;
    `;
    container.appendChild(el);
  });
}

/* ── HERO FX — LENS FLARES ── */
function buildFlares() {
  const container = document.getElementById('flaresLayer');
  const flareData = [
    { x: 20, y: 25, sz: 8, c: 'rgba(255,230,0,.9)',   fd: 2.5, fd2: 0   },
    { x: 80, y: 20, sz: 6, c: 'rgba(0,255,204,.9)',   fd: 3,   fd2: .5  },
    { x: 60, y: 75, sz: 5, c: 'rgba(255,45,120,.9)',  fd: 2,   fd2: 1   },
    { x: 35, y: 60, sz: 7, c: 'rgba(155,0,255,.8)',   fd: 3.5, fd2: 1.5 },
    { x: 90, y: 55, sz: 9, c: 'rgba(0,229,255,.9)',   fd: 2.8, fd2: .3  },
    { x: 15, y: 45, sz: 4, c: 'rgba(255,230,0,.7)',   fd: 2.2, fd2: .8  },
    { x: 70, y: 40, sz: 6, c: 'rgba(255,255,255,.8)', fd: 3.2, fd2: 1.2 }
  ];

  flareData.forEach(f => {
    const el = document.createElement('div');
    el.className = 'flare-item';
    el.style.cssText = `
      position: absolute;
      left: ${f.x}%;
      top: ${f.y}%;
      width: ${f.sz}px;
      height: ${f.sz}px;
      background: ${f.c};
      margin-left: -${f.sz / 2}px;
      margin-top: -${f.sz / 2}px;
      border-radius: 50%;
      --fd: ${f.fd}s;
      --fdelay: ${f.fd2}s;
      animation: flarePulse ${f.fd}s ease-in-out infinite ${f.fd2}s;
    `;

    // Cross arms
    const arm1 = document.createElement('div');
    arm1.style.cssText = `position:absolute;left:50%;top:-8px;width:1px;height:${f.sz + 16}px;background:${f.c};transform:translateX(-50%);`;
    const arm2 = document.createElement('div');
    arm2.style.cssText = `position:absolute;top:50%;left:-8px;height:1px;width:${f.sz + 16}px;background:${f.c};transform:translateY(-50%);`;

    el.appendChild(arm1);
    el.appendChild(arm2);
    container.appendChild(el);
  });
}

/* ── HERO FX — SPARKLES ── */
function buildSparkles() {
  const container = document.getElementById('sparklesLayer');
  const colors = ['#FFE600', '#00FFCC', '#FF2D78', '#9B00FF', '#fff', '#00E5FF'];

  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-item';
    const sz  = Math.random() * 14 + 6;
    const c   = colors[Math.floor(Math.random() * colors.length)];
    const spd = (Math.random() * 2 + 1).toFixed(1);
    const del = (Math.random() * 2).toFixed(1);
    el.style.cssText = `
      position: absolute;
      left: ${Math.random() * 95}%;
      top: ${Math.random() * 90}%;
      width: ${sz}px;
      height: ${sz}px;
      --sp: ${spd}s;
      --spd: -${del}s;
      animation: sparkleAnim ${spd}s ease-in-out infinite -${del}s;
    `;
    el.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20">
      <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" fill="${c}"/>
    </svg>`;
    container.appendChild(el);
  }
}

/* ── HERO FX — LIGHT STREAKS ── */
function buildStreaks() {
  const container = document.getElementById('streaksLayer');
  const streakData = [
    { top: '20%', w: 200, angle: '-25deg', sd: 5, sd2: 0,   c: 'rgba(0,255,204,.5)'  },
    { top: '45%', w: 160, angle: '-35deg', sd: 7, sd2: 1.5, c: 'rgba(255,230,0,.4)'  },
    { top: '65%', w: 240, angle: '-20deg', sd: 6, sd2: 3,   c: 'rgba(255,45,120,.4)' },
    { top: '30%', w: 180, angle: '-40deg', sd: 8, sd2: 2,   c: 'rgba(155,0,255,.35)' }
  ];

  streakData.forEach(s => {
    const el = document.createElement('div');
    el.style.cssText = `
      position: absolute;
      top: ${s.top};
      left: 0;
      width: ${s.w}px;
      height: 1px;
      background: linear-gradient(90deg, transparent, ${s.c}, transparent);
      animation: streakMove ${s.sd}s linear infinite ${s.sd2}s;
      --angle: ${s.angle};
    `;
    container.appendChild(el);
  });
}

/* ── AUDIO ENGINE ── */
let curAudio = null;
let curBtn   = null;
let curFill  = null;
let curCur   = null;
let curRaf   = null;

function fmt(seconds) {
  const m   = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${m}:${sec < 10 ? '0' : ''}${sec}`;
}

function stopCards() {
  if (curAudio) { curAudio.pause(); curAudio.currentTime = 0; }
  if (curBtn)   { curBtn.classList.remove('playing'); }
  if (curFill)  { curFill.style.width = '0%'; }
  if (curCur)   { curCur.textContent = '0:00'; }
  cancelAnimationFrame(curRaf);
  curAudio = curBtn = curFill = curCur = null;
}

function playCard(track, btn, fill, cur) {
  stopCards();
  stopHeroAudio();

  const audio = new Audio(track.preview);
  audio.volume = 0.85;
  curAudio = audio;
  curBtn   = btn;
  curFill  = fill;
  curCur   = cur;

  btn.classList.add('playing');
  audio.play().catch(() => {});

  function tick() {
    if (!audio.duration) { curRaf = requestAnimationFrame(tick); return; }
    const pct = (audio.currentTime / Math.min(audio.duration, 30)) * 100;
    fill.style.width    = Math.min(pct, 100) + '%';
    cur.textContent     = fmt(audio.currentTime);
    if (audio.currentTime >= 30 || audio.ended) { stopCards(); return; }
    curRaf = requestAnimationFrame(tick);
  }

  curRaf = requestAnimationFrame(tick);
  audio.addEventListener('ended', stopCards);
}

/* ── HERO PLAYER ── */
let heroAudio = null;
let heroRaf   = null;

function stopHeroAudio() {
  if (heroAudio) { heroAudio.pause(); heroAudio.currentTime = 0; heroAudio = null; }
  heroBtn.classList.remove('playing');
  heroFill.style.width  = '0%';
  heroCur.textContent   = '0:00';
  cancelAnimationFrame(heroRaf);
}

function startHero() {
  if (heroAudio) { stopHeroAudio(); return; }
  stopCards();

  const audio = new Audio(tracks[0].preview);
  audio.volume = 0.85;
  heroAudio = audio;

  heroBtn.classList.add('playing');
  audio.play().catch(() => {});

  function tick() {
    if (!audio.duration) { heroRaf = requestAnimationFrame(tick); return; }
    const pct = (audio.currentTime / Math.min(audio.duration, 30)) * 100;
    heroFill.style.width = Math.min(pct, 100) + '%';
    heroCur.textContent  = fmt(audio.currentTime);
    if (audio.currentTime >= 30 || audio.ended) { stopHeroAudio(); return; }
    heroRaf = requestAnimationFrame(tick);
  }

  heroRaf = requestAnimationFrame(tick);
  audio.addEventListener('ended', stopHeroAudio);
}

/* ── BUILD TRACK CARDS ── */
function buildCards() {
  const grid = document.getElementById('tracksGrid');

  tracks.forEach((track, i) => {
    const card = document.createElement('div');
    card.className = 'track-card';
    card.style.setProperty('--accent', track.accent);
    card.style.animationDelay = (i * 0.05 + 0.05) + 's';

    card.innerHTML = `
      <div class="card-top">
        <div class="track-rank-bg">${String(track.rank).padStart(2, '0')}</div>
        <div class="track-number">► TRACK ${String(track.rank).padStart(2, '0')}</div>
        <div class="track-title">${track.title}</div>
        <div class="track-artist">${track.artist}</div>
      </div>
      <div class="player-area">
        <div class="player-controls">
          <button class="play-btn" aria-label="Play preview">
            <span class="p-icon"></span>
            <span class="pause-bars"><span></span><span></span></span>
          </button>
          <div class="progress-wrap">
            <div class="progress-bar-bg">
              <div class="progress-bar-fill"></div>
            </div>
            <div class="progress-time">
              <span class="time-cur">0:00</span>
              <span class="time-tot">0:30</span>
            </div>
          </div>
          <a class="spotify-link" href="${track.url}" target="_blank">SPO<br>TIFY</a>
        </div>
      </div>
    `;

    const btn  = card.querySelector('.play-btn');
    const fill = card.querySelector('.progress-bar-fill');
    const cur  = card.querySelector('.time-cur');

    btn.addEventListener('click', () => {
      if (curBtn === btn && curAudio) { stopCards(); return; }
      playCard(track, btn, fill, cur);
    });

    grid.appendChild(card);
  });
}

/* ── INIT ── */
const heroBtn  = document.getElementById('heroBtn');
const heroFill = document.getElementById('heroFill');
const heroCur  = document.getElementById('heroCur');

heroBtn.addEventListener('click', startHero);

buildStars();
buildOrbs();
buildFlares();
buildSparkles();
buildStreaks();
buildCards();

// Autoplay hero track after short delay
setTimeout(startHero, 800);
