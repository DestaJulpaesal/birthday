/* ═══════════════════════════════════════════════════════
   GALLERY.JS — Photo/video data, masonry grid, lightbox,
                filter tabs, polaroid wall
   ═══════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════
   ★ CUSTOMISE: Menggunakan data file asli dari folder aset 
   Foto: assets/images/ (Lengkap A-Z, AA, AB, YY)
   Video: assets/videos/ (Lengkap 1-3)
   ══════════════════════════════════════════════════════ */
   const GALLERY_DATA = [
    // --- FOTO-FOTO ---
    { id: 1, type: 'photo', category: 'bucin', src: '../assets/images/A.jpg', caption: 'Definisi bersyukur punya kamu 🤍', date: 'Momen berdua', aspect: '3/4', emoji: '🥰', color: '#2a1520' },
    { id: 2, type: 'photo', category: 'bucin', src: '../assets/images/B.jpg', caption: 'Vibesnya kek lagi di drakor ya', date: 'Dua tahun lalu', aspect: '4/5', emoji: '🌹', color: '#1a1530' },
    { id: 3, type: 'photo', category: 'bucin', src: '../assets/images/C.jpg', caption: 'Candid-an paling bener emang', date: 'Minggu sore', aspect: '1/1', emoji: '☕', color: '#1a1510' },
    { id: 4, type: 'photo', category: 'bucin', src: '../assets/images/D.jpg', caption: 'Dandan rapi demi ayang', date: 'Tahun pertama', aspect: '3/4', emoji: '🎉', color: '#1a1030' },
    { id: 5, type: 'photo', category: 'random', src: '../assets/images/E.jpg', caption: 'Lagi liatin apa sih serius amat haha', date: 'Random capture', aspect: '16/9', emoji: '📱', color: '#201510' },
    { id: 6, type: 'photo', category: 'bucin', src: '../assets/images/F.jpg', caption: 'Sandaran paling nyaman sedunia', date: 'Hari santai', aspect: '4/5', emoji: '🌸', color: '#201520' },
    { id: 7, type: 'photo', category: 'bucin', src: '../assets/images/G.jpg', caption: 'Selingan jalan-jalan sore', date: 'Tahun kedua', aspect: '3/4', emoji: '✨', color: '#15152a' },
    { id: 8, type: 'photo', category: 'random', src: '../assets/images/H.jpg', caption: 'Mirror selfie aesthetic check', date: 'Iseng aja', aspect: '1/1', emoji: '🪞', color: '#101520' },
    { id: 9, type: 'photo', category: 'random', src: '../assets/images/I.jpg', caption: 'Vibesnya dapet banget di sini', date: 'Sebelum pamit', aspect: '4/3', emoji: '🌙', color: '#1a1020' },
    { id: 10, type: 'photo', category: 'bucin', src: '../assets/images/J.jpg', caption: 'Gemes banget pas senyum gini', date: 'Momen temu', aspect: '3/4', emoji: '💫', color: '#201520' },
    { id: 11, type: 'photo', category: 'bucin', src: '../assets/images/K.jpg', caption: 'Ketawa lepas no jaim-jaim club', date: 'Baru-baru ini', aspect: '16/9', emoji: '😆', color: '#201015' },
    { id: 12, type: 'photo', category: 'view', src: '../assets/images/L.jpg', caption: 'Sengaja difotoin biar inget hari ini', date: 'Babak baru', aspect: '1/1', emoji: '🌿', color: '#0f1a10' },
    { id: 13, type: 'photo', category: 'random', src: '../assets/images/M.jpg', caption: 'Muka ngantuk tapi tetep cakep', date: 'Sore hangat', aspect: '4/5', emoji: '💤', color: '#251520' },
    { id: 14, type: 'photo', category: 'random', src: '../assets/images/N.jpg', caption: 'Lagi mikirin menu makan malam ya?', date: 'Hari bahagia', aspect: '3/4', emoji: '🎈', color: '#152025' },
    { id: 15, type: 'photo', category: 'random', src: '../assets/images/O.jpg', caption: 'Vibes ungu-ungu gemes', date: 'Chill night', aspect: '1/1', emoji: '🔮', color: '#1a2520' },
    { id: 16, type: 'photo', category: 'bucin', src: '../assets/images/P.jpg', caption: 'Nyender mulu kek perangko', date: 'Sore itu', aspect: '16/9', emoji: '📸', color: '#202025' },
    { id: 17, type: 'photo', category: 'view', src: '../assets/images/Q.jpg', caption: 'Nyari spot foto bagus check', date: 'Jalan-jalan', aspect: '3/4', emoji: '🛒', color: '#1f1a15' },
    { id: 18, type: 'photo', category: 'random', src: '../assets/images/R.jpg', caption: 'Aesthetic bener sudut kafe ini', date: 'Cafe hopping', aspect: '3/4', emoji: '🪵', color: '#1c1c1c' },
    { id: 19, type: 'photo', category: 'random', src: '../assets/images/S.jpg', caption: 'Pesona kerudung putih emang ga ada lawan', date: 'Day out', aspect: '3/4', emoji: '🕊', color: '#22252a' },
    { id: 20, type: 'photo', category: 'random', src: '../assets/images/T.jpg', caption: 'Lagi ngeliatin siapa sihh?', date: 'Candid', aspect: '3/4', emoji: '👀', color: '#1b1a1f' },
    { id: 21, type: 'photo', category: 'view', src: '../assets/images/U.jpg', caption: 'Healing bentar liat air terjun', date: 'Nature trip', aspect: '3/4', emoji: '🍃', color: '#121a15' },
    { id: 22, type: 'photo', category: 'view', src: '../assets/images/V.jpg', caption: 'Belanja bareng nemu spot lucu', date: 'Groceries day', aspect: '3/4', emoji: '🛍', color: '#2a221f' },
    { id: 23, type: 'photo', category: 'view', src: '../assets/images/W.jpg', caption: 'Jalan setapak vibesnya seger pol', date: 'Greenery', aspect: '3/4', emoji: '🌲', color: '#152018' },
    { id: 24, type: 'photo', category: 'random', src: '../assets/images/X.jpg', caption: 'Satu foto sebelum balik', date: 'Weekend kelar', aspect: '3/4', emoji: '👋', color: '#201f25' },
    { id: 25, type: 'photo', category: 'random', src: '../assets/images/Y.jpg', caption: 'Nungguin fitting room lama bener', date: 'Mall day', aspect: '3/4', emoji: '👗', color: '#1c1a22' },
    { id: 26, type: 'photo', category: 'random', src: '../assets/images/Z.jpg', caption: 'Foto pas outfit lagi match', date: 'OOTD', aspect: '3/4', emoji: '👟', color: '#1a221c' },
    { id: 27, type: 'photo', category: 'random', src: '../assets/images/AA.jpg', caption: 'Peace sign dulu gak sih ✌️', date: 'Fun times', aspect: '3/4', emoji: '✨', color: '#251a20' },
    { id: 28, type: 'photo', category: 'random', src: '../assets/images/AB.jpg', caption: 'Cantiknya natural gapake rekayasa', date: 'Golden hour', aspect: '3/4', emoji: '💖', color: '#2a1f1a' },
    { id: 29, type: 'photo', category: 'random', src: '../assets/images/YY.jpg', caption: 'Muka lagi gemes-gemesnya', date: 'Silly face', aspect: '3/4', emoji: '🦖', color: '#221a25' },
  
    // --- VIDEO-VIDEO ---
    { id: 30, type: 'video', category: 'video', src: '../assets/videos/1.mp4', caption: 'Momen random yang ga boleh ilang dari memori', date: 'Bersama', aspect: '9/16', emoji: '🎬', color: '#1a0f20' },
    { id: 31, type: 'video', category: 'video', src: '../assets/videos/2.mp4', caption: 'Ngikutin trend toktok judul nya mah', date: 'Hari bahagia', aspect: '9/16', emoji: '🎥', color: '#20101a' },
    { id: 32, type: 'video', category: 'video', src: '../assets/videos/3.mp4', caption: 'POV: Jalan berdua tanpa arah tapi seru', date: 'Dunia nyata', aspect: '9/16', emoji: '📹', color: '#101520' }
  ];
  
  const POLAROID_DATA = [
    { src: '../assets/images/U.jpg', caption: 'Favorit aku sampe hari ini', emoji: '✨', color: '#251a20', rotate: -3 },
    { src: '../assets/images/B.jpg', caption: 'Foto Favorit kita', emoji: '💕', color: '#1a1530', rotate: 2 },
    { src: '../assets/images/YY.jpg', caption: 'Tercandu-candu sama tatapannya', emoji: '🫠', color: '#221a25', rotate: -1.5 },
    { src: '../assets/images/M.jpg', caption: '狂ったように美しい', emoji: '👔', color: '#201510', rotate: 3.5 },
    { src: '../assets/images/AB.jpg', caption: 'Paling lucu, gaboleh ilang pokoknya', emoji: '🤍', color: '#2a1f1a', rotate: -2 }
  ];
  
  (function initGallery() {
    if (document.body.dataset.page !== 'gallery') return;
  
    const { on, createElement } = window.utils;
  
    /* ── AOS Init ─────────────────────────────────────── */
    if (window.AOS) {
      AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
    }
  
    /* ── GSAP Hero ────────────────────────────────────── */
    document.addEventListener('loaderDone', () => {
      if (!window.gsap) return;
      gsap.registerPlugin(ScrollTrigger);
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.orb-1', { scale: 0 }, { scale: 1, duration: 1.4 }, 0)
        .fromTo('.orb-2', { scale: 0 }, { scale: 1, duration: 1.4 }, 0.2)
        .fromTo('.page-hero-content', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.3);
    });
  
    /* ══════════════════════════════════════════════════
        GALLERY GRID
       ══════════════════════════════════════════════════ */
    const grid = document.getElementById('gallery-grid');
    let lightboxImages = []; 
    let currentLightboxIdx = 0;
  
    function renderGallery(filter = 'all') {
      if (!grid) return;
      const filtered = filter === 'all'
        ? GALLERY_DATA
        : GALLERY_DATA.filter(item => item.category === filter);
  
      lightboxImages = filtered.filter(i => i.type === 'photo');
      grid.innerHTML = '';
  
      filtered.forEach((item, i) => {
        const el = document.createElement('div');
        el.className = 'gallery-item';
        el.setAttribute('role', 'listitem');
        el.style.setProperty('--aspect', item.aspect);
        el.setAttribute('data-aos', 'fade-up');
        el.setAttribute('data-aos-delay', String((i % 6) * 80));
        el.setAttribute('data-id', item.id);
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', item.caption);
  
        if (item.type === 'video') {
          el.innerHTML = `
            <div class="gallery-placeholder" style="--aspect:${item.aspect}; background: linear-gradient(135deg, ${item.color} 0%, #0a0a0f 100%)">
              <video src="${item.src}" style="width:100%; height:100%; object-fit:cover;" muted loop playsinline></video>
            </div>
            <span class="video-badge" aria-label="Video">▶ Video</span>
            <div class="gallery-overlay">
              <p class="gallery-caption">${item.caption}</p>
              <p class="gallery-date">${item.date}</p>
            </div>`;
            
            // Play otomatis pas di-hover
            const vEl = el.querySelector('video');
            el.addEventListener('mouseenter', () => vEl.play().catch(()=>{}));
            el.addEventListener('mouseleave', () => { vEl.pause(); vEl.currentTime = 0; });
        } else {
          // Render Element Foto Asli
          el.innerHTML = `
            <img src="${item.src}" alt="${item.caption}" style="width:100%; height:100%; object-fit:cover; display:block; aspect-ratio:${item.aspect};" loading="lazy" />
            <div class="gallery-overlay">
              <p class="gallery-caption">${item.caption}</p>
              <p class="gallery-date">${item.date}</p>
            </div>`;
  
          on(el, 'click', () => openLightbox(item));
          on(el, 'keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(item); }
          });
        }
  
        grid.appendChild(el);
      });
  
      if (window.AOS) AOS.refresh();
    }
  
    /* ── Filter buttons ───────────────────────────────── */
    document.querySelectorAll('.filter-btn').forEach(btn => {
      on(btn, 'click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
  
        const filter = btn.dataset.filter;
  
        if (window.gsap) {
          gsap.to(grid, {
            opacity: 0, y: 10, duration: 0.2,
            onComplete: () => {
              renderGallery(filter);
              gsap.to(grid, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
            }
          });
        } else {
          renderGallery(filter);
        }
      });
    });
  
    /* ══════════════════════════════════════════════════
        LIGHTBOX (Buka Detail Foto Besar)
       ══════════════════════════════════════════════════ */
    const lightbox = document.getElementById('lightbox');
    const lbImg    = document.getElementById('lightbox-img');
    const lbCap    = document.getElementById('lightbox-caption');
    const lbClose  = document.getElementById('lightbox-close');
    const lbPrev   = document.getElementById('lightbox-prev');
    const lbNext   = document.getElementById('lightbox-next');
  
    function openLightbox(item) {
      currentLightboxIdx = lightboxImages.findIndex(i => i.id === item.id);
      showLightboxItem(currentLightboxIdx);
      lightbox?.classList.add('open');
      document.body.style.overflow = 'hidden';
      lightbox?.focus();
    }
  
    function showLightboxItem(idx) {
      const item = lightboxImages[idx];
      if (!item || !lbImg) return;
      
      lbImg.src = item.src;
      lbImg.style.cssText = `
        max-width: 90vw;
        max-height: 80vh;
        object-fit: contain;
        display: block;
      `;
      lbImg.alt = item.caption;
      if (lbCap) lbCap.textContent = `${item.emoji} ${item.caption} — ${item.date}`;
    }
  
    function closeLightbox() {
      lightbox?.classList.remove('open');
      document.body.style.overflow = '';
    }
  
    if (lbClose) on(lbClose, 'click', closeLightbox);
    on(lightbox, 'click', (e) => { if (e.target === lightbox) closeLightbox(); });
  
    if (lbPrev) on(lbPrev, 'click', () => {
      currentLightboxIdx = (currentLightboxIdx - 1 + lightboxImages.length) % lightboxImages.length;
      showLightboxItem(currentLightboxIdx);
    });
  
    if (lbNext) on(lbNext, 'click', () => {
      currentLightboxIdx = (currentLightboxIdx + 1) % lightboxImages.length;
      showLightboxItem(currentLightboxIdx);
    });
  
    document.addEventListener('keydown', (e) => {
      if (!lightbox?.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbPrev?.click();
      if (e.key === 'ArrowRight') lbNext?.click();
    });
  
    /* ══════════════════════════════════════════════════
        POLAROID WALL
       ══════════════════════════════════════════════════ */
    const polaroidWall = document.getElementById('polaroid-wall');
    if (polaroidWall) {
      polaroidWall.innerHTML = POLAROID_DATA.map((p, i) => `
        <div class="polaroid" style="--rotate:${p.rotate}deg; animation-delay: ${i * 0.1}s" data-aos="fade-up" data-aos-delay="${i * 120}">
          <div class="polaroid-photo">
            <img src="${p.src}" alt="${p.caption}" style="width:100%; height:100%; object-fit:cover;" />
          </div>
          <p class="polaroid-caption">${p.emoji} ${p.caption}</p>
        </div>
      `).join('');
      if (window.AOS) AOS.refresh();
    }
  
    /* ══════════════════════════════════════════════════
        VIDEO GRID
       ══════════════════════════════════════════════════ */
    const videoGrid = document.getElementById('video-grid');
    if (videoGrid) {
      const videos = GALLERY_DATA.filter(i => i.type === 'video');
      videoGrid.innerHTML = videos.map((v, i) => `
        <div class="video-card glass-card" role="listitem" data-aos="fade-up" data-aos-delay="${i * 150}">
          <div class="video-thumb" style="--aspect:${v.aspect}; position:relative; overflow:hidden;">
            <video src="${v.src}" id="player-vid-${v.id}" style="width:100%; height:100%; object-fit:cover; display:block;"></video>
            <button class="video-play-btn" onclick="const vid = document.getElementById('player-vid-${v.id}'); if(vid.paused){vid.play(); this.textContent='⏸'}else{vid.pause(); this.textContent='▶'}" style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); z-index:10;" aria-label="Putar video: ${v.caption}">▶</button>
          </div>
          <div class="video-info">
            <p class="video-title">${v.caption}</p>
            <p class="video-date">${v.date}</p>
          </div>
        </div>
      `).join('');
    }
  
    /* ── Init ──────────────────────────────────────────── */
    renderGallery('all');
  })();