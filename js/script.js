// Hover-triggered blur: toggle body.blur-on when hovering the trigger
const blurTrigger = document.getElementById("blurTrigger");
if (blurTrigger) {
  blurTrigger.addEventListener("mouseenter", () => document.body.classList.add("blur-on"));
  blurTrigger.addEventListener("mouseleave", () => document.body.classList.remove("blur-on"));
  // Touch / tap support
  blurTrigger.addEventListener("click", () => document.body.classList.toggle("blur-on"));
}

// Lightbox preview for all zoomable images across pages
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(src, alt, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}

document.querySelectorAll(".zoomable").forEach((el) => {
  el.addEventListener("click", () => {
    const img = el.querySelector("img");
    if (!img) return;
    openLightbox(img.src, img.alt, el.dataset.caption || img.alt);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});

// Custom cursor: precise dot + smoothly trailing ring (mouse on desktop, finger on touch)
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");
const finePointer = window.matchMedia("(pointer: fine)").matches;
const cursorReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (cursorDot && cursorRing && !cursorReducedMotion) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const placeDot = () => {
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  };

  if (finePointer) {
    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      placeDot();
      document.body.classList.add("cursor-ready");
    });

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-ready");
    });
  }

  // Touch / pen support: dot + ring follow the finger
  const onTouch = (event) => {
    const t = event.touches[0];
    if (!t) return;
    mouseX = t.clientX;
    mouseY = t.clientY;
    placeDot();
    document.body.classList.add("cursor-ready");
    if (event.target.closest(".zoomable")) {
      document.body.classList.add("cursor-hover");
    }
  };
  document.addEventListener("touchstart", onTouch, { passive: true });
  document.addEventListener("touchmove", onTouch, { passive: true });
  document.addEventListener("touchend", () => {
    document.body.classList.remove("cursor-ready", "cursor-hover");
  });

  let cursorRaf = null;
  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    cursorRaf = requestAnimationFrame(renderRing);
  }
  cursorRaf = requestAnimationFrame(renderRing);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (cursorRaf !== null) cancelAnimationFrame(cursorRaf);
      cursorRaf = null;
      document.body.classList.remove("cursor-ready");
    } else if (cursorRaf === null) {
      cursorRaf = requestAnimationFrame(renderRing);
    }
  });

  if (finePointer) {
    const hoverTargetSelector = ".zoomable, a, button, .dot-link, .highlight-card";
    document.addEventListener("mouseover", (event) => {
      if (event.target.closest(".zoomable")) {
        document.body.classList.add("cursor-hover");
        document.body.classList.remove("cursor-link");
      } else if (event.target.closest(hoverTargetSelector)) {
        document.body.classList.add("cursor-link");
        document.body.classList.remove("cursor-hover");
      } else {
        document.body.classList.remove("cursor-hover", "cursor-link");
      }
    });
  }
}
const sections = Array.from(document.querySelectorAll(".page"));
const dotLinks = Array.from(document.querySelectorAll(".dot-link"));

if ("IntersectionObserver" in window && sections.length && dotLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetId = `#${entry.target.id}`;
        dotLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === targetId);
        });
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => observer.observe(section));
}

// Animated ocean water ripple & twinkling sun glints on Page 01
const waterBanner = document.getElementById("waterBanner");
const waterTurbulence = document.getElementById("waterTurbulence");
const waterDisplacement = document.getElementById("waterDisplacement");
const waterCanvas = document.getElementById("waterSparkles");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (waterBanner && waterTurbulence && waterDisplacement && waterCanvas && !prefersReducedMotion) {
  const ctx = waterCanvas.getContext("2d");
  const sparkles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: 0.8 + Math.random() * 1.9,
    speed: 0.008 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    freq: 1.3 + Math.random() * 2.2,
  }));

  let isHovering = false;
  let pointerX = 0.5;
  let isVisible = true;
  let animFrameId = null;

  function resizeSparkleCanvas() {
    const rect = waterBanner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    waterCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    waterCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeSparkleCanvas();
  window.addEventListener("resize", resizeSparkleCanvas);

  waterBanner.addEventListener("mouseenter", () => {
    isHovering = true;
  });
  waterBanner.addEventListener("mouseleave", () => {
    isHovering = false;
  });
  waterBanner.addEventListener("mousemove", (event) => {
    const rect = waterBanner.getBoundingClientRect();
    pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  });

  if ("IntersectionObserver" in window) {
    const bannerObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && animFrameId === null) {
          animFrameId = requestAnimationFrame(animateWater);
        }
      },
      { threshold: 0.05 }
    );
    bannerObserver.observe(waterBanner);
  }

  let currentScale = 11;
  const startTime = performance.now();

  function animateWater(now) {
    if (!isVisible) {
      animFrameId = null;
      return;
    }

    const t = (now - startTime) * 0.001;
    const bfX = 0.012 + Math.sin(t * 0.85) * 0.0024 + (isHovering ? (pointerX - 0.5) * 0.002 : 0);
    const bfY = 0.048 + Math.cos(t * 1.15) * 0.0075;
    waterTurbulence.setAttribute("baseFrequency", `${bfX.toFixed(5)} ${bfY.toFixed(5)}`);

    const targetScale = isHovering ? 18 : 11 + Math.sin(t * 0.7) * 2.5;
    currentScale += (targetScale - currentScale) * 0.08;
    waterDisplacement.setAttribute("scale", currentScale.toFixed(2));

    const width = waterBanner.clientWidth;
    const height = waterBanner.clientHeight;
    ctx.clearRect(0, 0, width, height);

    sparkles.forEach((s) => {
      const xNorm = (s.x + t * s.speed) % 1;
      const yNorm = s.y + Math.sin(t * 1.4 + s.phase) * 0.012;
      const alpha = Math.max(0, Math.sin(t * s.freq + s.phase)) * 0.65;
      if (alpha < 0.05) return;

      const px = xNorm * width;
      const py = yNorm * height;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, s.radius * 4.5);
      grad.addColorStop(0, `rgba(255, 248, 220, ${alpha})`);
      grad.addColorStop(0.45, `rgba(255, 230, 170, ${alpha * 0.45})`);
      grad.addColorStop(1, "rgba(255, 230, 170, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, s.radius * 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    animFrameId = requestAnimationFrame(animateWater);
  }

  animFrameId = requestAnimationFrame(animateWater);
}

// Travel marquee: duplicate tiles for a seamless infinite loop + magnetic pull
const travelMarquee = document.getElementById("travelMarquee");
const travelMagnet = document.getElementById("travelMagnet");
const travelStrip = document.getElementById("travelStrip");

if (travelMarquee && travelMagnet && travelStrip) {
  const originals = Array.from(travelStrip.children);
  originals.forEach((tile) => {
    const clone = tile.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    travelStrip.appendChild(clone);
  });

  // Re-bind lightbox for cloned tiles
  travelStrip.querySelectorAll(".zoomable").forEach((el) => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      if (!img) return;
      openLightbox(img.src, img.alt, el.dataset.caption || img.alt);
    });
  });

  if (window.matchMedia("(pointer: fine)").matches) {
    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const renderMagnet = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      travelMagnet.style.transform = `translate(${curX.toFixed(2)}px, ${curY.toFixed(2)}px)`;
      rafId = requestAnimationFrame(renderMagnet);
    };

    travelMarquee.addEventListener("mousemove", (event) => {
      const rect = travelMarquee.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 26;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
    });

    travelMarquee.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rafId = requestAnimationFrame(renderMagnet);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          if (rafId !== null) cancelAnimationFrame(rafId);
          rafId = null;
        } else if (rafId === null) {
          rafId = requestAnimationFrame(renderMagnet);
        }
      });
    }
  }
}
