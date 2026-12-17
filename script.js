document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lightbox state
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox?.querySelector(".lightbox-img");
  const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
  const lightboxPrev = lightbox?.querySelector(".lightbox-nav.prev");
  const lightboxNext = lightbox?.querySelector(".lightbox-nav.next");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");

  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderLightbox() {
    if (!lightbox || !lightboxImg || !lightboxCaption || lightboxItems.length === 0) return;
    const current = lightboxItems[lightboxIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    lightboxCaption.textContent = current.alt;
    const showNav = lightboxItems.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = showNav ? "grid" : "none";
    if (lightboxNext) lightboxNext.style.display = showNav ? "grid" : "none";
  }

  function openLightbox(items, index) {
    if (!lightbox) return;
    lightboxItems = items;
    lightboxIndex = index;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  });
  lightboxNext?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightbox();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lightboxPrev?.click();
    if (e.key === "ArrowRight") lightboxNext?.click();
  });

  // Initialize Carousels
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-track img"));
    const prevBtn = carousel.querySelector(".carousel-btn.prev");
    const nextBtn = carousel.querySelector(".carousel-btn.next");
    const dotsWrap = carousel.querySelector(".carousel-dots");
    const counter = carousel.querySelector(".carousel-counter");

    if (!track || slides.length === 0) return;

    let current = 0;

    // Build dots
    const dots = slides.map((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => goTo(idx));
      dotsWrap?.appendChild(dot);
      return dot;
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
    }

    prevBtn?.addEventListener("click", () => goTo(current - 1));
    nextBtn?.addEventListener("click", () => goTo(current + 1));

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        goTo(delta > 0 ? current - 1 : current + 1);
      }
    }, { passive: true });

    // Lightbox trigger on slide click
    const slideItems = slides.map((img) => ({ src: img.src, alt: img.alt }));
    slides.forEach((img, idx) => {
      img.addEventListener("click", () => openLightbox(slideItems, idx));
    });

    goTo(0);
  });

  // Lightbox for Other Projects images
  document.querySelectorAll("[data-lightbox]").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox([{ src: img.src, alt: img.alt }], 0);
    });
  });
});
