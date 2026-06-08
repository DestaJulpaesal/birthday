/* ═══════════════════════════════════════════════════════
   MUSIC-PLAYER.JS — Playlist, controls, progress, disc spin
   (With LocalStorage Persistence on Page Navigation)
   ═══════════════════════════════════════════════════════ */

   (function initMusicPlayer() {
    const { on, formatTime, clamp } = window.utils;
  
    /* ── CUSTOMISE: Your playlist ──────────────────────── */
    const PLAYLIST = [
      { title: 'Perfect',             artist: 'Ed Sheeran',             duration: '4:23', src: 'assets/audio/Perfect.mp3' },
      { title: 'All of Me',            artist: 'John Legend',            duration: '4:29', src: 'assets/audio/AllToTime.mp3' },
      { title: 'A Thousand Years',     artist: 'Christina Perri',        duration: '4:45', src: 'assets/audio/AYears.mp3' },
      { title: 'Back To You',          artist: 'John Mayer',             duration: '3:00', src: 'assets/audio/BackToYou.mp3' },
      { title: 'Thinking Out Loud',    artist: 'Ed Sheeran',             duration: '4:41', src: 'assets/audio/Thinking.mp3' },
    ];
  
    // Elements
    const audio     = document.getElementById('audio-player');
    const disc      = document.getElementById('album-disc');
    const btnPlay   = document.getElementById('btn-play');
    const btnPrev   = document.getElementById('btn-prev');
    const btnNext   = document.getElementById('btn-next');
    const titleEl   = document.getElementById('player-title');
    const artistEl  = document.getElementById('player-artist');
    const timeCurr  = document.getElementById('time-current');
    const timeTotal = document.getElementById('time-total');
    const progTrack = document.getElementById('progress-track');
    const progFill  = document.getElementById('progress-fill');
    const progThumb = document.getElementById('progress-thumb');
    const playlist  = document.getElementById('playlist');
  
    if (!btnPlay) return; // Player not on this page
  
    let currentIndex = 0;
    let isPlaying    = false;
    let isSeeking    = false;
  
    /* ── Build playlist UI ───────────────────────────── */
    function renderPlaylist() {
      if (!playlist) return;
      playlist.innerHTML = '';
      PLAYLIST.forEach((song, i) => {
        const item = document.createElement('div');
        item.className = `playlist-item${i === currentIndex ? ' active' : ''}`;
        item.setAttribute('role', 'listitem');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `${song.title} by ${song.artist}`);
        item.innerHTML = `
          <span class="playlist-num">${i === currentIndex ? '♪' : i + 1}</span>
          <span class="playlist-song-name">${song.title}</span>
          <span class="playlist-artist" style="font-size:.75rem;color:var(--text-muted);white-space:nowrap">${song.artist}</span>
          <span class="playlist-duration">${song.duration}</span>
        `;
        on(item, 'click', () => loadTrack(i, true));
        on(item, 'keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); loadTrack(i, true); }
        });
        playlist.appendChild(item);
      });
    }
  
    /* ── Load a track ─────────────────────────────────── */
    function loadTrack(index, autoplay = false) {
      currentIndex = clamp(index, 0, PLAYLIST.length - 1);
      const song = PLAYLIST[currentIndex];
  
      if (titleEl)  titleEl.textContent  = song.title;
      if (artistEl) artistEl.textContent = song.artist;
      if (timeCurr) timeCurr.textContent = '0:00';
      if (timeTotal) timeTotal.textContent = song.duration;
  
      // Simpan indeks track aktif saat ini agar persisten saat ganti halaman
      localStorage.setItem('audio_current_index', currentIndex);
  
      resetProgress();
      renderPlaylist();
  
      if (audio && song.src) {
        audio.src = song.src;
        if (autoplay) {
          play();
        } else {
          audio.load();
        }
      } else if (autoplay && !song.src) {
        // No audio file — simulate playing state visually
        setPlayState(true);
        simulateProgress();
      }
    }
  
    /* ── Play / Pause ─────────────────────────────────── */
    function play() {
      if (audio && audio.src) {
        audio.play()
          .then(() => setPlayState(true))
          .catch((err) => {
            console.log("Autoplay dicegah oleh browser, menunggu interaksi user.", err);
            setPlayState(false);
          });
      } else {
        setPlayState(true);
        simulateProgress();
      }
    }
  
    function pause() {
      if (audio) audio.pause();
      setPlayState(false);
    }
  
    function setPlayState(playing) {
      isPlaying = playing;
      if (btnPlay) btnPlay.textContent = playing ? '⏸' : '▶';
      btnPlay?.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      if (disc) disc.classList.toggle('playing', playing);
      
      // Simpan status pemutaran aktif/tidaknya ke localStorage
      localStorage.setItem('audio_is_playing', playing ? 'true' : 'false');
    }
  
    /* ── Simulate progress (when no audio file) ────────── */
    let simTimer = null;
    let simProgress = 0;
  
    function simulateProgress() {
      clearInterval(simTimer);
      simTimer = setInterval(() => {
        if (!isPlaying) { clearInterval(simTimer); return; }
        simProgress = Math.min(simProgress + 0.5, 100);
        updateProgressUI(simProgress / 100);
        if (simProgress >= 100) {
          clearInterval(simTimer);
          simProgress = 0;
          next();
        }
      }, 200);
    }
  
    function updateProgressUI(ratio) {
      if (progFill)  progFill.style.width = (ratio * 100) + '%';
      if (progThumb) progThumb.style.left  = (ratio * 100) + '%';
    }
  
    function resetProgress() {
      updateProgressUI(0);
      if (timeCurr) timeCurr.textContent = '0:00';
      simProgress = 0;
      clearInterval(simTimer);
    }
  
    /* ── Audio events ─────────────────────────────────── */
    if (audio) {
      audio.addEventListener('timeupdate', () => {
        if (isSeeking || !audio.duration) return;
        const ratio = audio.currentTime / audio.duration;
        updateProgressUI(ratio);
        if (timeCurr) timeCurr.textContent = formatTime(audio.currentTime);
        
        // Catat detik berjalan secara real-time ke localStorage
        localStorage.setItem('audio_current_time', audio.currentTime);
      });
  
      audio.addEventListener('loadedmetadata', () => {
        if (timeTotal) timeTotal.textContent = formatTime(audio.duration);
      });
  
      audio.addEventListener('ended', () => {
        setPlayState(false);
        localStorage.removeItem('audio_current_time'); // Reset waktu jika lagu beres
        next();
      });
  
      // Sinkronisasi manual jika user melakukan pause/play lewat control bawaan device/OS
      audio.addEventListener('play', () => setPlayState(true));
      audio.addEventListener('pause', () => setPlayState(false));
    }
  
    /* ── Progress track click / drag ─────────────────── */
    if (progTrack) {
      function seek(e) {
        const rect  = progTrack.getBoundingClientRect();
        const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
        updateProgressUI(ratio);
        if (audio && audio.duration) {
          audio.currentTime = ratio * audio.duration;
          if (timeCurr) timeCurr.textContent = formatTime(audio.currentTime);
        } else {
          simProgress = ratio * 100;
        }
      }
  
      on(progTrack, 'mousedown', (e) => {
        isSeeking = true;
        seek(e);
        const onMove = (e) => seek(e);
        const onUp   = () => { isSeeking = false; document.removeEventListener('mousemove', onMove); };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp, { once: true });
      });
  
      on(progTrack, 'touchstart', (e) => {
        isSeeking = true;
        seek(e.touches[0]);
      }, { passive: true });
  
      on(progTrack, 'touchmove', (e) => {
        if (isSeeking) seek(e.touches[0]);
      }, { passive: true });
  
      on(progTrack, 'touchend', () => { isSeeking = false; }, { passive: true });
  
      on(progTrack, 'keydown', (e) => {
        if (!audio) return;
        if (e.key === 'ArrowRight') audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
        if (e.key === 'ArrowLeft')  audio.currentTime = Math.max(audio.currentTime - 5, 0);
      });
    }
  
    /* ── Controls ─────────────────────────────────────── */
    function prev() {
      const idx = (currentIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
      loadTrack(idx, isPlaying);
    }
  
    /* Membuat fungsi next global/tersedia di scope init agar bisa dipanggil */
    function next() {
      const idx = (currentIndex + 1) % PLAYLIST.length;
      loadTrack(idx, isPlaying);
    }
  
    if (btnPlay) on(btnPlay, 'click', () => isPlaying ? pause() : play());
    if (btnPrev) on(btnPrev, 'click', prev);
    if (btnNext) on(btnNext, 'click', next);
  
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        isPlaying ? pause() : play();
      }
    });
  
    /* ── Init & Restore State ─────────────────────────── */
    const savedIndex     = localStorage.getItem('audio_current_index');
    const savedTime      = localStorage.getItem('audio_current_time');
    const savedIsPlaying = localStorage.getItem('audio_is_playing');
  
    // Restore track index terakhir
    if (savedIndex !== null) {
      currentIndex = parseInt(savedIndex, 10);
    }
  
    // Load track tanpa langsung trigger autoplay (false) untuk setup awal
    loadTrack(currentIndex, false);
  
    // Jika di halaman sebelumnya lagu berstatus 'playing', kembalikan posisinya
    if (audio && savedTime && savedIsPlaying === 'true') {
      audio.addEventListener('loadedmetadata', () => {
        audio.currentTime = parseFloat(savedTime);
        play();
      }, { once: true });
    }
  })();