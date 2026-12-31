// Smooth scroll from hero button to main content
document.getElementById("open-surprise-btn").addEventListener("click", () => {
  const target = document.getElementById("gallery");
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
});

// ------------------------------------------------------------
// Photo Gallery: auto-generate items from /photos filenames
// ------------------------------------------------------------
const galleryGrid = document.getElementById("gallery-grid");

// Keep this list in sync with files inside /photos.
// Tip: use .jpg/.jpeg/.png for best browser compatibility (HEIC may not render).
const photoFiles = [
  "IMG-20220324-WA0002.jpg",
  "IMG-20220324-WA0025.jpg",
  "IMG-20220328-WA0021.jpg",
  "IMG-20220519-WA0050.jpg",
  "IMG-20220704-WA0030.jpg",
  "IMG-20221109-WA0025.jpg",
  "IMG-20230709-WA0005.jpg",
  "IMG-20230709-WA0008.jpg",
  "IMG-20240411-WA0042.jpg",
  "IMG-20240412-WA0028.jpg",
  "IMG-20241207-WA0065.jpg",
  "IMG-20250104-WA0112.jpg",
  "IMG-20250104-WA0116.jpg",
  "IMG-20250104-WA0124.jpg",
  "IMG-20250208-WA0040.jpg",
  "IMG-20250309-WA0006.jpg",
  "IMG-20250418-WA0008.jpg",
  "IMG-20250517-WA0062.jpg",
  "IMG-20250811-WA0010.jpg",
  "IMG-20250901-WA0026.jpg",
  "IMG-20260311-WA0046.jpg",
  "IMG-20260311-WA0047.jpg",
  "IMG-20260311-WA0048.jpg",
  "IMG-20260311-WA0049.jpg",
  "IMG-20260311-WA0050.jpg",
  "IMG-20260311-WA0051.jpg",
  "IMG-20260311-WA0052.jpg",
  "IMG-20260311-WA0053.jpg",
  "IMG-20260311-WA0054.jpg",
  "IMG-20260311-WA0055.jpg",
  "IMG-20260311-WA0056.jpg",
  "IMG-20260311-WA0057.jpg",
  "IMG-20260311-WA0058.jpg",
  "IMG-20260311-WA0059.jpg",
  "IMG-20260311-WA0060.jpg",
  "IMG_20190625_142827.jpg",
  "IMG_20190906_120858.jpg",
  "IMG_20191027_121003.jpg",
  "IMG_20200207_161532.jpg",
  "IMG_20200220_152704.jpg",
  "IMG_20210205_144448.jpg",
  "IMG_20210205_144735.jpg",
  "IMG_20210205_152646.jpg",
  "IMG_20210316_124747.jpg",
  "IMG_20210316_124753.jpg",
  "IMG_20210318_170519.jpg",
  "IMG_20210318_170720.jpg",
  "IMG_20210908_155948.jpg",
  "IMG_20210908_161148.jpg",
  "IMG_20211103_165932.jpg",
  "IMG_20211122_165854.jpg",
  "IMG_20211223_171839.jpg",
  "IMG_20220307_140653.jpg",
  "IMG_20220308_110310.jpg",
  "IMG_20220324_065924.jpg",
  "IMG_20220324_141208.jpg",
  "IMG_20220326_135510.jpg",
  "IMG_20220326_150056.jpg",
  "IMG_20220326_152256.jpg",
  "IMG_20220327_124746.jpg",
  "IMG_20220327_131013.jpg",
  "IMG_20220327_131220.jpg",
  "IMG_20220327_131532.jpg",
  "IMG_20220328_110028.jpg",
  "IMG_20220328_114449.jpg",
  "IMG_20220328_115005.jpg",
  "IMG_20220328_152603.jpg",
  "IMG_20220329_150107.jpg",
  "IMG_20221021_171000.jpg",
  "IMG_20240411_144118229_HDR.jpg",
  "IMG_20240706_165201398.jpg",
  "IMG_20240929_132509264_HDR.jpg",
  "IMG_20241207_122424493_HDR.jpg",
  "IMG_20241207_140831260_MF_PORTRAIT.jpg",
  "IMG_20241207_140915365_MF_PORTRAIT.jpg",
  "IMG_20250208_172154449_MF_PORTRAIT.jpg",
  "IMG_20250208_175640168_HDR.jpg",
  "IMG_20250417_164942914_MF_PORTRAIT.jpg",
  "IMG_20250417_164946961_MF_PORTRAIT.jpg",
  "IMG_20250417_165052817_HDR.jpg",
  "IMG_20250517_122633807_MF_PORTRAIT.jpg",
  "IMG_20250517_122636632_MF_PORTRAIT.jpg",
  "IMG_20250706_180305662_HDR.jpg",
  "IMG_5761.JPG",
  "IMG_7103.HEIC",
  "IMG_7809.HEIC",
  "original_66e43793-56bc-478e-9675-8cbf9904cc42_IMG_20250104_174407074_HDR.jpg",
];

function buildGallery() {
  if (!galleryGrid) return;

  const fragment = document.createDocumentFragment();

  photoFiles.forEach((file, idx) => {
    const wrapper = document.createElement("div");
    wrapper.className = "gallery-item reveal";

    const img = document.createElement("img");
    img.src = `photos/${file}`;
    img.alt = `Memory ${idx + 1} with Sreeshma`;
    img.loading = "lazy";

    // If an image can't be rendered (e.g., HEIC in most browsers), remove it cleanly.
    img.addEventListener("error", () => {
      wrapper.remove();
    });

    wrapper.appendChild(img);
    fragment.appendChild(wrapper);
  });

  galleryGrid.appendChild(fragment);
}

buildGallery();

// Lightbox for gallery images
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

function wireLightboxHandlers() {
  document.querySelectorAll(".gallery-item img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImage.src = img.src;
      lightbox.classList.add("active");
    });
  });
}

wireLightboxHandlers();

// Close lightbox on button click / background click / ESC
lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    lightbox.classList.remove("active");
  }
});

// Scroll reveal animations using IntersectionObserver
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        // Once revealed, no need to observe further
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach((el) => observer.observe(el));

// Final surprise: confetti + message reveal
const confettiContainer = document.getElementById("confetti-container");
const finalBtn = document.getElementById("final-surprise-btn");
const finalMessage = document.getElementById("final-message");

/**
 * Create a simple confetti burst using DOM elements.
 * Pieces are absolutely positioned and removed after animation.
 */
function launchConfetti() {
  const confettiCount = 120;
  const duration = 2400; // ms

  for (let i = 0; i < confettiCount; i++) {
    const piece = document.createElement("span");
    piece.classList.add("confetti-piece");

    // random horizontal start
    piece.style.left = Math.random() * 100 + "vw";

    // random animation duration and delay for variety
    const fallDuration = 2 + Math.random() * 1.5; // seconds
    const delay = Math.random() * 0.5; // seconds
    piece.style.animationDuration = fallDuration + "s";
    piece.style.animationDelay = delay + "s";

    // slight size differences
    const scale = 0.7 + Math.random() * 0.7;
    piece.style.transformOrigin = "center";
    piece.style.transform = `scale(${scale})`;

    confettiContainer.appendChild(piece);

    // Clean up after animation completes
    setTimeout(() => {
      piece.remove();
    }, (fallDuration + delay) * 1000);
  }

  // Ensure leftover pieces are cleared eventually
  setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, duration + 1000);
}

finalBtn.addEventListener("click", () => {
  // Trigger confetti
  launchConfetti();

  // Show heartfelt message with fade-in
  finalMessage.classList.add("visible");
});

// ------------------------------------------------------------
// New Year 2027 Note — time-locked to IST Jan 1 12:00 AM – Jan 3 11:59 PM
// IST = UTC+5:30
// Window: 2027-01-01 00:00:00 IST  →  2026-12-31 18:30:00 UTC
//         2027-01-03 23:59:59 IST  →  2027-01-03 18:29:59 UTC
// ------------------------------------------------------------
(function initNewYearNote() {
  const section   = document.getElementById("newyear");
  const envelope  = document.getElementById("newyear-envelope");
  const note      = document.getElementById("newyear-note");
  const openBtn   = document.getElementById("open-newyear-btn");

  if (!section || !envelope || !note || !openBtn) return;

  // Define the unlock window in UTC (IST - 5h30m)
  const UNLOCK_UTC  = new Date("2026-12-31T18:30:00Z"); // 2027 Jan 1 00:00 IST
  const LOCK_UTC    = new Date("2027-01-03T18:30:00Z"); // 2027 Jan 3 23:59:59 IST ≈ Jan 3 18:29:59 UTC (use end of Jan 4 00:00 IST for inclusive Jan 3)

  function isWithinWindow() {
    const now = new Date();
    return now >= UNLOCK_UTC && now < LOCK_UTC;
  }

  function checkAndReveal() {
    if (isWithinWindow()) {
      section.style.display = "";
      // Trigger IntersectionObserver for the reveal animation
      const revealEl = section.querySelector(".reveal");
      if (revealEl) observer.observe(revealEl);
    } else {
      section.style.display = "none";
    }
  }

  // Track whether the note has been opened
  let noteOpened = false;

  // Open envelope → reveal note with confetti
  openBtn.addEventListener("click", () => {
    noteOpened = true;
    envelope.style.display = "none";
    note.style.display = "";
    // Tiny confetti burst for the note reveal
    launchConfetti();
    // Scroll the note into comfortable view
    note.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // --- Countdown ticker ---
  const countdownEl  = document.getElementById("newyear-countdown");
  const cdDays       = document.getElementById("cd-days");
  const cdHours      = document.getElementById("cd-hours");
  const cdMins       = document.getElementById("cd-mins");
  const cdSecs       = document.getElementById("cd-secs");

  function pad(n) { return String(n).padStart(2, "0"); }

  function updateCountdown() {
    const now  = new Date();
    const diff = UNLOCK_UTC - now;

    if (diff <= 0) {
      // Time's up — hide countdown, trigger reveal
      if (countdownEl) countdownEl.style.display = "none";
      checkAndReveal();
      return;
    }

    const totalSecs = Math.floor(diff / 1000);
    const secs  = totalSecs % 60;
    const mins  = Math.floor(totalSecs / 60) % 60;
    const hours = Math.floor(totalSecs / 3600) % 24;
    const days  = Math.floor(totalSecs / 86400);

    if (cdDays)  cdDays.textContent  = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMins)  cdMins.textContent  = pad(mins);
    if (cdSecs)  cdSecs.textContent  = pad(secs);
  }

  function checkAndReveal() {
    const now = new Date();

    if (now < UNLOCK_UTC) {
      // Before window — show countdown, hide envelope & note
      section.style.display = "";
      if (countdownEl) countdownEl.style.display = "";
      envelope.style.display = "none";
      note.style.display = "none";
    } else if (isWithinWindow()) {
      // Inside window — hide countdown, show envelope (or keep note if already opened)
      if (countdownEl) countdownEl.style.display = "none";
      section.style.display = "";
      if (!noteOpened) {
        envelope.style.display = "";
        note.style.display = "none";
      }
      const revealEl = section.querySelector(".reveal");
      if (revealEl) observer.observe(revealEl);
    } else {
      // After window — hide everything
      section.style.display = "none";
    }
  }

  // Check on load
  checkAndReveal();

  // Tick every second for the countdown
  setInterval(() => {
    updateCountdown();
    checkAndReveal();
  }, 1000);
})();
