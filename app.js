const GHAZALS = window.GHAZALS;

// ═══════════════════════════════════════════
// Local Lucide Icon SVGs (Bulletproof Offline System)
// ═══════════════════════════════════════════
const LUCIDE_ICONS = {
  shuffle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.2 0 2.3.6 3 1.7l1.1 1.6"/><path d="m15.4 12.8 1.2 1.7c.8 1.1 2 1.7 3.2 1.7H22"/><path d="m18 14 4 4-4 4"/></svg>`,
  'skip-back': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`,
  'skip-forward': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/></svg>`,
  repeat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  'repeat-1': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  'volume-2': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.702.702 0 0 0-1.201-.496L5.344 8H2.5A1.5 1.5 0 0 0 1 9.5v5A1.5 1.5 0 0 0 2.5 16h2.844l4.455 3.794a.702.702 0 0 0 1.201-.496z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  'volume-1': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.702.702 0 0 0-1.201-.496L5.344 8H2.5A1.5 1.5 0 0 0 1 9.5v5A1.5 1.5 0 0 0 2.5 16h2.844l4.455 3.794a.702.702 0 0 0 1.201-.496z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
  volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.702.702 0 0 0-1.201-.496L5.344 8H2.5A1.5 1.5 0 0 0 1 9.5v5A1.5 1.5 0 0 0 2.5 16h2.844l4.455 3.794a.702.702 0 0 0 1.201-.496z"/></svg>`,
  'volume-x': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.702.702 0 0 0-1.201-.496L5.344 8H2.5A1.5 1.5 0 0 0 1 9.5v5A1.5 1.5 0 0 0 2.5 16h2.844l4.455 3.794a.702.702 0 0 0 1.201-.496z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/><path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5Z"/><path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"/></svg>`,
  'maximize-2': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></svg>`,
  library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14M12 6v14M8 8v12M4 4v16"/></svg>`
};

const lucide = {
  createIcons: function() {
    document.querySelectorAll('[data-lucide]').forEach(el => {
      const iconName = el.getAttribute('data-lucide');
      const svgHtml = LUCIDE_ICONS[iconName];
      if (svgHtml) {
        const temp = document.createElement('div');
        temp.innerHTML = svgHtml.trim();
        const svg = temp.firstElementChild;
        if (svg) {
          svg.setAttribute('data-lucide', iconName);
          const origClass = el.getAttribute('class') || '';
          svg.setAttribute('class', (origClass + ' lucide lucide-' + iconName).trim());
          if (el.id) svg.id = el.id;
          const origStyle = el.getAttribute('style');
          if (origStyle) svg.setAttribute('style', origStyle);
          el.replaceWith(svg);
        }
      }
    });
  }
};
window.lucide = lucide;

// ═══════════════════════════════════════════
// App State & Local Storage
// ═══════════════════════════════════════════
let player = null;
let isPlayerReady = false;
let pendingPlay = false;
let currentSongIndex = -1;
let isPlaying = false;
let isMuted = false;
let previousVolume = 100;
let progressUpdateTimer = null;

// Playback Modes
let isShuffle = false;
let repeatMode = 0; // 0 = Off, 1 = Repeat All, 2 = Repeat One
let favorites = JSON.parse(localStorage.getItem('ghazal_favorites') || '[]');

// Ambient Audio Generator State
let ambientAudioCtx = null;
let ambientGainNode = null;
let isAmbientPlaying = false;

// Library Filter State
let currentArtistFilter = 'all';
let currentSearchQuery = '';

// UI Elements
const starsContainer = document.getElementById('stars-container');
const firefliesContainer = document.getElementById('fireflies-container');
const bgPhoto = document.getElementById('bg-photo');
const statusLed = document.getElementById('status-led');
const playerStatusText = document.getElementById('player-status-text');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const vinylDisc = document.getElementById('vinyl-disc');
const vinylThumbnail = document.getElementById('vinyl-thumbnail');
const musicWave = document.getElementById('music-wave');
const progressSlider = document.getElementById('progress-slider');
const timeCurrent = document.getElementById('time-current');
const timeDuration = document.getElementById('time-duration');

// Action Buttons
const btnPlayPause = document.getElementById('btn-play-pause');
const playIcon = document.getElementById('play-icon');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const shuffleIcon = document.getElementById('shuffle-icon');
const btnRepeat = document.getElementById('btn-repeat');
const repeatIcon = document.getElementById('repeat-icon');
const btnFav = document.getElementById('btn-fav');
const favIcon = document.getElementById('fav-icon');

// Volume Controls
const btnMute = document.getElementById('btn-mute');
const volumeIcon = document.getElementById('volume-icon');
const volumeSlider = document.getElementById('volume-slider');

// Header & Drawer Buttons
const btnAmbient = document.getElementById('btn-ambient');
const btnLibrary = document.getElementById('btn-library'); // May be null if button removed
const btnZen = document.getElementById('btn-zen');
const libraryDrawer = document.getElementById('library-drawer');
const libraryOverlay = document.getElementById('library-overlay');
const btnCloseLibrary = document.getElementById('btn-close-library');
const librarySearch = document.getElementById('library-search');
const btnClearSearch = document.getElementById('btn-clear-search');
const ghazalListContainer = document.getElementById('ghazal-list');
const libraryCount = document.getElementById('library-count');

// ═══════════════════════════════════════════
// 1. Immersive Starry Sky & Fireflies
// ═══════════════════════════════════════════
function initStarrySky() {
  const starCount = 65;
  if (!starsContainer) return;
  starsContainer.innerHTML = '';
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const x = Math.random() * 100;
    const y = Math.random() * 60;
    const size = Math.random() * 2.2 + 0.6;
    const duration = Math.random() * 5 + 2.5;
    const delay = Math.random() * 5;
    
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty('--star-duration', `${duration}s`);
    star.style.setProperty('--star-delay', `${delay}s`);
    
    if (Math.random() > 0.75) {
      star.classList.add('bright');
    }
    
    starsContainer.appendChild(star);
  }
}

function initFireflies() {
  const fireflyCount = 14;
  if (!firefliesContainer) return;
  firefliesContainer.innerHTML = '';
  
  for (let i = 0; i < fireflyCount; i++) {
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    
    const x = 10 + Math.random() * 80;
    const y = 25 + Math.random() * 65;
    const duration = 12 + Math.random() * 14;
    const delay = Math.random() * 10;
    const size = 2 + Math.random() * 3.5;
    
    firefly.style.left = `${x}%`;
    firefly.style.top = `${y}%`;
    firefly.style.width = `${size}px`;
    firefly.style.height = `${size}px`;
    firefly.style.setProperty('--ff-duration', `${duration}s`);
    firefly.style.setProperty('--ff-delay', `${delay}s`);
    
    firefliesContainer.appendChild(firefly);
  }
}

function initMouseParallax() {
  document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 15;
    if (bgPhoto) {
      bgPhoto.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1.03)`;
    }
  });
}

// ═══════════════════════════════════════════
// 2. Playback Control Logic
// ═══════════════════════════════════════════
function loadSong(index, autoPlay = true) {
  if (index < 0 || index >= GHAZALS.length) return;
  
  currentSongIndex = index;
  const song = GHAZALS[currentSongIndex];

  if (trackTitle) trackTitle.textContent = song.title;
  if (trackArtist) trackArtist.textContent = song.artist;
  if (vinylThumbnail) vinylThumbnail.src = song.thumbnail;
  
  updateFavoriteState();

  if (progressSlider) {
    progressSlider.value = 0;
    progressSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.15) 100%)`;
  }
  if (timeCurrent) timeCurrent.textContent = '0:00';
  if (timeDuration) timeDuration.textContent = '0:00';

  document.title = `${song.title} - ${song.artist} | Ghazalretro`;

  updateActiveLibraryItem();

  if (player && isPlayerReady && player.loadVideoById) {
    if (autoPlay) {
      player.loadVideoById(song.id);
    } else {
      player.cueVideoById(song.id);
    }
  }
}

function togglePlay() {
  if (!player || !isPlayerReady) {
    // Queue the play for when player is ready
    pendingPlay = !pendingPlay;
    // Give visual feedback: toggle icon immediately
    if (playIcon) {
      playIcon.setAttribute('data-lucide', pendingPlay ? 'pause' : 'play');
      lucide.createIcons();
    }
    return;
  }
  
  if (isPlaying) {
    player.pauseVideo();
  } else {
    if (currentSongIndex === -1) {
      const randomIndex = Math.floor(Math.random() * GHAZALS.length);
      loadSong(randomIndex, true);
    } else {
      player.playVideo();
    }
  }
}

function playNext() {
  if (!player || !isPlayerReady) return;
  if (repeatMode === 2) {
    player.seekTo(0, true);
    player.playVideo();
    return;
  }

  let nextIndex;
  if (isShuffle) {
    nextIndex = Math.floor(Math.random() * GHAZALS.length);
  } else {
    nextIndex = currentSongIndex + 1;
    if (nextIndex >= GHAZALS.length) {
      if (repeatMode === 1) {
        nextIndex = 0;
      } else {
        return;
      }
    }
  }

  loadSong(nextIndex, true);
}

function playPrev() {
  if (!player || !isPlayerReady) return;
  if (player.getCurrentTime) {
    const currentTime = player.getCurrentTime();
    if (currentTime > 3) {
      player.seekTo(0, true);
      return;
    }
  }

  let prevIndex;
  if (isShuffle) {
    prevIndex = Math.floor(Math.random() * GHAZALS.length);
  } else {
    prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) {
      prevIndex = GHAZALS.length - 1;
    }
  }

  loadSong(prevIndex, true);
}

// ═══════════════════════════════════════════
// 3. Modes (Shuffle, Repeat, Favorites)
// ═══════════════════════════════════════════
function toggleShuffle() {
  isShuffle = !isShuffle;
  if (btnShuffle) btnShuffle.classList.toggle('active', isShuffle);
}

function toggleRepeat() {
  repeatMode = (repeatMode + 1) % 3;
  if (repeatMode === 0) {
    if (btnRepeat) btnRepeat.classList.remove('active');
    if (repeatIcon) repeatIcon.setAttribute('data-lucide', 'repeat');
  } else if (repeatMode === 1) {
    if (btnRepeat) btnRepeat.classList.add('active');
    if (repeatIcon) repeatIcon.setAttribute('data-lucide', 'repeat');
  } else if (repeatMode === 2) {
    if (btnRepeat) btnRepeat.classList.add('active');
    if (repeatIcon) repeatIcon.setAttribute('data-lucide', 'repeat-1');
  }
  lucide.createIcons();
}

function updateFavoriteState() {
  if (currentSongIndex === -1) return;
  const song = GHAZALS[currentSongIndex];
  const isFav = favorites.some(item => item.id === song.id);
  if (btnFav) btnFav.classList.toggle('active', isFav);
  if (favIcon) {
    favIcon.setAttribute('data-lucide', 'heart');
    if (isFav) {
      favIcon.style.fill = '#ff4757';
      favIcon.style.stroke = '#ff4757';
    } else {
      favIcon.style.fill = 'none';
      favIcon.style.stroke = 'currentColor';
    }
  }
  lucide.createIcons();
}

function toggleFavorite() {
  if (currentSongIndex === -1) return;
  const song = GHAZALS[currentSongIndex];
  const existingIdx = favorites.findIndex(item => item.id === song.id);

  if (existingIdx >= 0) {
    favorites.splice(existingIdx, 1);
  } else {
    favorites.push(song);
  }

  localStorage.setItem('ghazal_favorites', JSON.stringify(favorites));
  updateFavoriteState();
  if (currentArtistFilter === 'favorites') {
    renderGhazalList();
  }
}

// ═══════════════════════════════════════════
// 4. Volume & Progress Timer
// ═══════════════════════════════════════════
function setVolume(value) {
  if (volumeSlider) {
    volumeSlider.value = value;
    const percent = value;
    volumeSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) ${percent}%, rgba(255, 255, 255, 0.15) ${percent}%, rgba(255, 255, 255, 0.15) 100%)`;
  }
  if (player && player.setVolume) {
    player.setVolume(value);
  }
  isMuted = (value === 0);
  updateMuteIcon();
}

function toggleMute() {
  isMuted = !isMuted;
  if (isMuted) {
    previousVolume = volumeSlider ? volumeSlider.value : 100;
    setVolume(0);
  } else {
    setVolume(previousVolume > 10 ? previousVolume : 80);
  }
}

function updateMuteIcon() {
  if (!volumeIcon) return;
  const val = volumeSlider ? parseInt(volumeSlider.value, 10) : 100;
  if (isMuted) {
    volumeIcon.setAttribute('data-lucide', 'volume-x');
  } else if (val < 35) {
    volumeIcon.setAttribute('data-lucide', 'volume');
  } else if (val < 70) {
    volumeIcon.setAttribute('data-lucide', 'volume-1');
  } else {
    volumeIcon.setAttribute('data-lucide', 'volume-2');
  }
  lucide.createIcons();
}

function startProgressTimer() {
  stopProgressTimer();
  progressUpdateTimer = setInterval(updateProgressBar, 500);
}

function stopProgressTimer() {
  if (progressUpdateTimer) {
    clearInterval(progressUpdateTimer);
    progressUpdateTimer = null;
  }
}

function formatTime(seconds) {
  if (isNaN(seconds) || seconds === undefined) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateProgressBar() {
  if (!player || !player.getCurrentTime || !player.getDuration) return;
  const currentTime = player.getCurrentTime();
  const duration = player.getDuration();
  
  if (duration > 0) {
    const percent = (currentTime / duration) * 100;
    if (progressSlider) {
      progressSlider.value = percent;
      progressSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) ${percent}%, rgba(255, 255, 255, 0.15) ${percent}%, rgba(255, 255, 255, 0.15) 100%)`;
    }
    if (timeCurrent) timeCurrent.textContent = formatTime(currentTime);
    if (timeDuration) timeDuration.textContent = formatTime(duration);
  }
}

// ═══════════════════════════════════════════
// 5. Procedural Web Audio Night Sound Generator
// ═══════════════════════════════════════════
function toggleAmbientNightSound() {
  if (isAmbientPlaying) {
    stopAmbientSound();
  } else {
    startAmbientSound();
  }
}

function startAmbientSound() {
  try {
    if (!ambientAudioCtx) {
      ambientAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ambientAudioCtx.state === 'suspended') {
      ambientAudioCtx.resume();
    }

    ambientGainNode = ambientAudioCtx.createGain();
    ambientGainNode.gain.setValueAtTime(0.08, ambientAudioCtx.currentTime);
    ambientGainNode.connect(ambientAudioCtx.destination);

    const bufferSize = ambientAudioCtx.sampleRate * 2;
    const noiseBuffer = ambientAudioCtx.createBuffer(1, bufferSize, ambientAudioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ambientAudioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = ambientAudioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 350;

    whiteNoise.connect(filter);
    filter.connect(ambientGainNode);
    whiteNoise.start();

    isAmbientPlaying = true;
    if (btnAmbient) btnAmbient.classList.add('active');
  } catch (err) {
    console.error("Ambient Audio error:", err);
  }
}

function stopAmbientSound() {
  if (ambientGainNode && ambientAudioCtx) {
    ambientGainNode.gain.linearRampToValueAtTime(0.001, ambientAudioCtx.currentTime + 0.5);
    setTimeout(() => {
      if (ambientAudioCtx) ambientAudioCtx.suspend();
    }, 500);
  }
  isAmbientPlaying = false;
  if (btnAmbient) btnAmbient.classList.remove('active');
}

// ═══════════════════════════════════════════
// 6. Library Drawer & Search (Code remains active for shortcuts and DOM elements)
// ═══════════════════════════════════════════
function openLibraryDrawer() {
  if (libraryDrawer) libraryDrawer.classList.add('open');
  if (libraryOverlay) libraryOverlay.classList.add('open');
  renderGhazalList();
}

function closeLibraryDrawer() {
  if (libraryDrawer) libraryDrawer.classList.remove('open');
  if (libraryOverlay) libraryOverlay.classList.remove('open');
}

function renderGhazalList() {
  if (!ghazalListContainer) return;
  ghazalListContainer.innerHTML = '';
  let filtered = GHAZALS;

  if (currentArtistFilter === 'favorites') {
    filtered = favorites;
  } else if (currentArtistFilter !== 'all') {
    filtered = GHAZALS.filter(song => song.artist === currentArtistFilter);
  }

  if (currentSearchQuery.trim() !== '') {
    const q = currentSearchQuery.toLowerCase();
    filtered = filtered.filter(song =>
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q)
    );
  }

  if (libraryCount) libraryCount.textContent = filtered.length;

  if (filtered.length === 0) {
    ghazalListContainer.innerHTML = `
      <div style="text-align: center; color: var(--silver); padding: 2rem 0; font-size: 0.85rem;">
        No ghazals found.
      </div>
    `;
    return;
  }

  filtered.forEach((song) => {
    const originalIndex = GHAZALS.findIndex(g => g.id === song.id);
    const isCurrent = (originalIndex === currentSongIndex);

    const item = document.createElement('div');
    item.className = `ghazal-item ${isCurrent ? 'active' : ''}`;
    item.dataset.index = originalIndex;

    item.innerHTML = `
      <img src="${song.thumbnail}" alt="${song.title}" class="item-thumb">
      <div class="item-info">
        <div class="item-title">${song.title}</div>
        <div class="item-artist">${song.artist}</div>
      </div>
      <div class="item-play-icon" data-lucide="${isCurrent && isPlaying ? 'pause' : 'play'}">
      </div>
    `;

    item.addEventListener('click', () => {
      loadSong(originalIndex, true);
      closeLibraryDrawer();
    });

    ghazalListContainer.appendChild(item);
  });

  lucide.createIcons();
}

function updateActiveLibraryItem() {
  if (!ghazalListContainer) return;
  const items = ghazalListContainer.querySelectorAll('.ghazal-item');
  items.forEach(item => {
    const idx = parseInt(item.dataset.index, 10);
    const isCurrent = (idx === currentSongIndex);
    item.classList.toggle('active', isCurrent);
  });
}

function toggleZenMode() {
  document.body.classList.toggle('zen-mode');
}

// ═══════════════════════════════════════════
// 8. YouTube API Ready & State Events
// ═══════════════════════════════════════════
window.onYouTubeIframeAPIReady = function() {
  // Use the song already pre-loaded by initInitialSong()
  const initialSong = GHAZALS[currentSongIndex >= 0 ? currentSongIndex : 0];
  if (currentSongIndex < 0) currentSongIndex = 0;
  
  player = new YT.Player('youtube-player', {
    height: '360',
    width: '640',
    videoId: initialSong.id,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      rel: 0,
      showinfo: 0,
      origin: window.location.origin
    },
    events: {
      onReady: (e) => {
        isPlayerReady = true;
        setVolume(100);
        // If user already clicked play before API was ready, start now
        if (pendingPlay) {
          pendingPlay = false;
          player.playVideo();
        }
      },
      onStateChange: onPlayerStateChange,
      onError: (e) => setTimeout(playNext, 1200)
    }
  });
};

function onPlayerStateChange(event) {
  switch(event.data) {
    case YT.PlayerState.PLAYING:
      isPlaying = true;
      if (playIcon) playIcon.setAttribute('data-lucide', 'pause');
      if (statusLed) statusLed.classList.add('active');
      if (playerStatusText) playerStatusText.textContent = 'Now Playing';
      if (vinylDisc) vinylDisc.classList.add('playing');
      if (musicWave) musicWave.classList.add('playing');
      startProgressTimer();
      break;
      
    case YT.PlayerState.PAUSED:
    case YT.PlayerState.BUFFERING:
      isPlaying = false;
      if (playIcon) playIcon.setAttribute('data-lucide', 'play');
      if (statusLed) statusLed.classList.remove('active');
      if (playerStatusText) playerStatusText.textContent = event.data === YT.PlayerState.BUFFERING ? 'Buffering...' : 'Paused';
      if (vinylDisc) vinylDisc.classList.remove('playing');
      if (musicWave) musicWave.classList.remove('playing');
      stopProgressTimer();
      break;
      
    case YT.PlayerState.ENDED:
      isPlaying = false;
      if (playIcon) playIcon.setAttribute('data-lucide', 'play');
      if (statusLed) statusLed.classList.remove('active');
      if (vinylDisc) vinylDisc.classList.remove('playing');
      if (musicWave) musicWave.classList.remove('playing');
      stopProgressTimer();
      playNext();
      break;
  }
  updateActiveLibraryItem();
  lucide.createIcons();
}

// ═══════════════════════════════════════════
// 9. Setup Event Listeners & Shortcuts
// ═══════════════════════════════════════════
function setupEventListeners() {
  if (btnPlayPause) btnPlayPause.addEventListener('click', togglePlay);
  if (btnNext) btnNext.addEventListener('click', playNext);
  if (btnPrev) btnPrev.addEventListener('click', playPrev);
  if (btnShuffle) btnShuffle.addEventListener('click', toggleShuffle);
  if (btnRepeat) btnRepeat.addEventListener('click', toggleRepeat);
  if (btnFav) btnFav.addEventListener('click', toggleFavorite);
  if (btnMute) btnMute.addEventListener('click', toggleMute);
  
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => setVolume(parseInt(e.target.value, 10)));
  }
  
  if (progressSlider) {
    progressSlider.addEventListener('input', (e) => {
      if (!player || !isPlayerReady || !player.getDuration) return;
      const duration = player.getDuration();
      if (duration > 0) {
        const seekToTime = (parseInt(e.target.value, 10) / 100) * duration;
        player.seekTo(seekToTime, true);
        if (timeCurrent) timeCurrent.textContent = formatTime(seekToTime);
        const percent = e.target.value;
        progressSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) ${percent}%, rgba(255, 255, 255, 0.15) ${percent}%, rgba(255, 255, 255, 0.15) 100%)`;
      }
    });
  }

  // Header & Drawer Listeners
  if (btnAmbient) btnAmbient.addEventListener('click', toggleAmbientNightSound);
  if (btnLibrary) btnLibrary.addEventListener('click', openLibraryDrawer); // Won't execute if btn removed from HTML
  if (btnCloseLibrary) btnCloseLibrary.addEventListener('click', closeLibraryDrawer);
  if (libraryOverlay) libraryOverlay.addEventListener('click', closeLibraryDrawer);
  if (btnZen) btnZen.addEventListener('click', toggleZenMode);

  // Search input events
  if (librarySearch) {
    librarySearch.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      if (btnClearSearch) btnClearSearch.hidden = (currentSearchQuery === '');
      renderGhazalList();
    });
  }

  if (btnClearSearch) {
    btnClearSearch.addEventListener('click', () => {
      if (librarySearch) librarySearch.value = '';
      currentSearchQuery = '';
      btnClearSearch.hidden = true;
      renderGhazalList();
    });
  }

  // Artist Filter Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentArtistFilter = e.target.dataset.filter;
      renderGhazalList();
    });
  });

  // Keyboard Shortcuts Listener
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;

    switch(e.code) {
      case 'Space':
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowRight':
        e.preventDefault();
        playNext();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        playPrev();
        break;
      case 'KeyM':
        toggleMute();
        break;
      case 'KeyZ':
        toggleZenMode();
        break;
      case 'KeyL':
        // Secret keyboard shortcut to open Treasury remains active for power users
        if (libraryDrawer && libraryDrawer.classList.contains('open')) {
          closeLibraryDrawer();
        } else {
          openLibraryDrawer();
        }
        break;
      case 'Escape':
        closeLibraryDrawer();
        if (document.body.classList.contains('zen-mode')) {
          document.body.classList.remove('zen-mode');
        }
        break;
    }
  });

  // Click on background exits Zen
  document.body.addEventListener('click', (e) => {
    if (document.body.classList.contains('zen-mode') && !e.target.closest('.app-header') && !e.target.closest('.player-main')) {
      document.body.classList.remove('zen-mode');
    }
  });
}

function loadYoutubeAPI() {
  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

function startClock() {
  const clockEl = document.getElementById('clock-display');
  if (!clockEl) return;
  function updateTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    clockEl.textContent = `${hours}:${minutes} ${ampm}`;
  }
  updateTime();
  setInterval(updateTime, 1000);
}

function initInitialSong() {
  const startIdx = Math.floor(Math.random() * GHAZALS.length);
  currentSongIndex = startIdx;
  const initialSong = GHAZALS[currentSongIndex];
  
  if (trackTitle) trackTitle.textContent = initialSong.title;
  if (trackArtist) trackArtist.textContent = initialSong.artist;
  if (vinylThumbnail) vinylThumbnail.src = initialSong.thumbnail;
  if (progressSlider) {
    progressSlider.value = 0;
    progressSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.15) 100%)`;
  }
  updateFavoriteState();
}

function initApp() {
  initStarrySky();
  initFireflies();
  initMouseParallax();
  initInitialSong();
  setupEventListeners();
  loadYoutubeAPI();
  startClock();
  
  // Set initial slider track fills
  if (volumeSlider) {
    volumeSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) 100%, rgba(255, 255, 255, 0.15) 100%, rgba(255, 255, 255, 0.15) 100%)`;
  }
  if (progressSlider) {
    progressSlider.style.background = `linear-gradient(to right, var(--gold) 0%, var(--gold) 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.15) 100%)`;
  }
  
  lucide.createIcons();
}

// ReadyState Check and Initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
