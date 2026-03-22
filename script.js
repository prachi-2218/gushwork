const images = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80", // construction
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80", // pipes
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", // building
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80", // industrial
  "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80", // solar pipes infra
  "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&w=1200&q=80"  // plumbing
];

const mainImage = document.getElementById("mainImage");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");
const thumbs = Array.from(document.querySelectorAll(".thumb"));

let currentIndex = 0;

function setActive(index) {
  currentIndex = index;
  mainImage.src = images[currentIndex];

  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}

prevBtn.addEventListener("click", () => {
  const nextIndex = (currentIndex - 1 + images.length) % images.length;
  setActive(nextIndex);
});

nextBtn.addEventListener("click", () => {
  const nextIndex = (currentIndex + 1) % images.length;
  setActive(nextIndex);
});

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const index = Number(thumb.dataset.index);
    setActive(index);
  });
});

setActive(0);

// ================= APPLICATIONS IMAGE CAROUSEL =================

const appsTrack = document.querySelector(".apps-track");
const appsPrev = document.querySelector(".apps-btn.prev");
const appsNext = document.querySelector(".apps-btn.next");

if (appsTrack && appsPrev && appsNext) {

  let offset = 0;

  function getMaxOffset() {
    // Total scrollable distance = full track width minus visible slider width
    return appsTrack.scrollWidth - document.querySelector(".apps-slider").offsetWidth;
  }

  function getStep() {
    // Step by one card width + gap
    const firstCard = appsTrack.querySelector(".app-card");
    return firstCard ? firstCard.offsetWidth + 20 : 340;
  }

  function updateAppsSlider() {
    const maxOffset = getMaxOffset();

    // Clamp offset
    offset = Math.max(0, Math.min(offset, maxOffset));

    appsTrack.style.transform = `translateX(-${offset}px)`;

    appsPrev.disabled = offset <= 0;
    // Disable next when we're at or past the end (allow 1px tolerance)
    appsNext.disabled = offset >= maxOffset - 1;
  }

  appsNext.addEventListener("click", () => {
    offset += getStep();
    // Snap to end if we'd overshoot
    const maxOffset = getMaxOffset();
    if (offset > maxOffset) offset = maxOffset;
    updateAppsSlider();
  });

  appsPrev.addEventListener("click", () => {
    offset -= getStep();
    updateAppsSlider();
  });

  window.addEventListener("resize", () => {
    updateAppsSlider();
  });

  updateAppsSlider();
}

const processImages = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
];

let procIndex = 0;

const procImg = document.getElementById("processImage");
const procPrev = document.querySelector(".proc-btn.prev");
const procNext = document.querySelector(".proc-btn.next");

if(procImg){

  function updateProc(){
    procImg.src = processImages[procIndex];
  }

  procNext.addEventListener("click", ()=>{
    procIndex = (procIndex + 1) % processImages.length;
    updateProc();
  });

  procPrev.addEventListener("click", ()=>{
    procIndex = (procIndex - 1 + processImages.length) % processImages.length;
    updateProc();
  });

  // Initialize the first image on page load
  updateProc();

}

// ================= MODAL =================

const openModalBtn = document.getElementById("openModal");
const modal = document.getElementById("catalogModal");
const closeModalBtn = document.getElementById("closeModal");

if (openModalBtn && modal) {

  openModalBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("active");
  });

  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  // Close on outside click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  // ESC key close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal.classList.remove("active");
    }
  });
}

// ================= QUOTE MODAL =================

const quoteModal = document.getElementById("quoteModal");
const closeQuoteModalBtn = document.getElementById("closeQuoteModal");

// All buttons that should open the quote modal
const quoteOpenBtns = document.querySelectorAll(".cta-primary, .features-btn");

if (quoteModal && quoteOpenBtns.length > 0) {

  // Open modal
  quoteOpenBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      quoteModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close button
  if (closeQuoteModalBtn) {
    closeQuoteModalBtn.addEventListener("click", () => {
      quoteModal.classList.remove("active");
      document.body.style.overflow = "";
    });
  }

  // Close on overlay click
  quoteModal.addEventListener("click", (e) => {
    if (e.target === quoteModal) {
      quoteModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  // Close on ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && quoteModal.classList.contains("active")) {
      quoteModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}


/* ─── LENS ZOOM ─── */
(function () {
  const wrap         = document.querySelector('.main-image-wrap');
  const img          = document.getElementById('mainImage');
  const lens         = document.querySelector('.zoom-lens');
  const preview      = document.querySelector('.zoom-preview');
  const previewInner = document.querySelector('.zoom-preview-inner');

  if (!wrap || !img || !lens || !preview || !previewInner) return;

  const ZOOM   = 2.5;
  const LENS_W = 120;
  const LENS_H = 120;
  const PREV_H = 300;

  function updateZoom(e) {
    const rect = img.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    // Clamp lens within image bounds
    let lensX = x - LENS_W / 2;
    let lensY = y - LENS_H / 2;
    lensX = Math.max(0, Math.min(lensX, rect.width  - LENS_W));
    lensY = Math.max(0, Math.min(lensY, rect.height - LENS_H));

    lens.style.left = lensX + 'px';
    lens.style.top  = lensY + 'px';

    // Zoomed background
    const bgW =  rect.width  * ZOOM;
    const bgH =  rect.height * ZOOM;
    const bgX = -(lensX * ZOOM);
    const bgY = -(lensY * ZOOM);

    previewInner.style.backgroundImage    = `url(${img.src})`;
    previewInner.style.backgroundSize     = `${bgW}px ${bgH}px`;
    previewInner.style.backgroundPosition = `${bgX}px ${bgY}px`;

    // Keep preview vertically centered near cursor
    let previewTop = y - PREV_H / 2;
    previewTop = Math.max(0, Math.min(previewTop, rect.height - PREV_H));
    preview.style.top = previewTop + 'px';
  }

  wrap.addEventListener('mousemove', (e) => {
    if (e.target.closest('.carousel-btn')) return;
    updateZoom(e);
  });

  wrap.addEventListener('mouseover', (e) => {
    if (e.target.closest('.carousel-btn')) {
      lens.style.display    = 'none';
      preview.style.display = 'none';
    }
  });

  wrap.addEventListener('mouseleave', () => {
    lens.style.display    = 'none';
    preview.style.display = 'none';
  });

  wrap.addEventListener('mouseenter', (e) => {
    if (!e.target.closest('.carousel-btn')) {
      lens.style.display    = 'block';
      preview.style.display = 'block';
    }
  });
})();

/* ─── LIGHTBOX ─── */
(function () {
  const lightboxImages = [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&w=1200&q=80"
  ];

  let currentIndex = 0;

  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev  = document.getElementById('lightboxPrev');
  const lightboxNext  = document.getElementById('lightboxNext');
  const lightboxCtr   = document.getElementById('lightboxCounter');
  const mainImageWrap = document.querySelector('.main-image-wrap');

  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = lightboxImages[currentIndex];
    lightboxCtr.textContent = `${currentIndex + 1} / ${lightboxImages.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + lightboxImages.length) % lightboxImages.length;
    lightboxImg.src = lightboxImages[currentIndex];
    lightboxCtr.textContent = `${currentIndex + 1} / ${lightboxImages.length}`;
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % lightboxImages.length;
    lightboxImg.src = lightboxImages[currentIndex];
    lightboxCtr.textContent = `${currentIndex + 1} / ${lightboxImages.length}`;
  }

  mainImageWrap.addEventListener('click', function (e) {
    if (e.target.closest('.carousel-btn')) return;
    const activeThumb = document.querySelector('.thumb.active');
    const idx = activeThumb ? parseInt(activeThumb.dataset.index) : 0;
    openLightbox(idx);
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
})();
