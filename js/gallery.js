/**
 * Gallery interactions: Before/After comparison drag sliders and finished exteriors lightbox.
 */
(function () {
  "use strict";

  function initCompareSliders() {
    document.querySelectorAll("[data-compare-slider]").forEach(function (container) {
      const beforeWrap = container.querySelector("[data-compare-before]");
      const divider = container.querySelector("[data-compare-divider]");
      if (!beforeWrap || !divider) return;

      let dragging = false;

      function updatePosition(clientX) {
        const rect = container.getBoundingClientRect();
        if (!rect.width) return;
        const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
        beforeWrap.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
        divider.style.left = pct + "%";
      }

      container.addEventListener("pointerdown", function (e) {
        dragging = true;
        if (e.target && typeof e.target.setPointerCapture === "function") {
          try {
            e.target.setPointerCapture(e.pointerId);
          } catch (_) {}
        }
        updatePosition(e.clientX);
      });

      container.addEventListener("pointermove", function (e) {
        if (dragging) updatePosition(e.clientX);
      });

      container.addEventListener("pointerup", function () {
        dragging = false;
      });

      container.addEventListener("pointerleave", function () {
        dragging = false;
      });
    });
  }

  function initLightbox() {
    const lightbox = document.querySelector("[data-lightbox]");
    const lightboxImg = document.querySelector("[data-lightbox-img]");
    const closeBtn = document.querySelector("[data-lightbox-close]");
    if (!lightbox || !lightboxImg) return;

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
    }

    function closeLightbox() {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      lightboxImg.src = "";
      lightboxImg.alt = "";
    }

    document.querySelectorAll("[data-lightbox-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const img = btn.querySelector("img");
        if (img) openLightbox(img.src, img.alt);
      });
    });

    lightbox.addEventListener("click", function () {
      closeLightbox();
    });

    lightboxImg.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCompareSliders();
    initLightbox();
  });
})();
