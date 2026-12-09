/* =============================================================================
   TA-SEEN PORTFOLIO — HEXAGON LOADER + CUSTOM CURSOR
   Load this file with defer, after js/main.js.
   ========================================================================== */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ===== 1. PAGE LOADER ===== */
  function initPageLoader() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    const startedAt = performance.now();
    const minimumDisplay = reducedMotion.matches ? 180 : 850;
    let isFinishing = false;
    let fallbackTimer = 0;

    function finishLoading(force = false) {
      if (isFinishing) return;
      isFinishing = true;

      const elapsed = performance.now() - startedAt;
      const delay = force ? 0 : Math.max(0, minimumDisplay - elapsed);

      window.setTimeout(() => {
        document.documentElement.classList.add("page-ready");
        loader.setAttribute("aria-hidden", "true");
        window.clearTimeout(fallbackTimer);

        // Remove the overlay after its fade-out has finished.
        window.setTimeout(() => loader.remove(), 750);
      }, delay);
    }

    // If a remote asset is slow, never leave the visitor behind the loader.
    fallbackTimer = window.setTimeout(() => finishLoading(true), 4500);

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", () => finishLoading(), { once: true });
    }
  }


  /* ===== 2. CUSTOM CURSOR
     - follows the mouse exactly (centred on the pointer)
     - stays hidden until the mouse first moves, and when it leaves the window
     - shrinks a little while pressed and sends out a ripple on every click
     - not used on touch screens (the real touch behaviour is kept) ===== */
  function initCursor() {
    const cursor = document.querySelector(".cursor");
    if (!cursor) return;

    // Only devices with a real mouse or trackpad get the custom cursor
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      cursor.remove();
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let x = 0;
    let y = 0;
    let pressed = false;
    let frame = 0;

    // One paint per screen refresh, however many mouse events arrive.
    // The press shrink lives INSIDE this transform (after the move), so it
    // shrinks around the pointer instead of pulling the cursor sideways.
    function paint() {
      frame = 0;
      cursor.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${pressed ? 0.8 : 1})`;
    }

    function schedulePaint() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function ripple(clickX, clickY) {
      if (reducedMotion.matches) return;

      const ring = document.createElement("span");
      ring.className = "cursor-ripple";
      ring.style.left = `${clickX}px`;
      ring.style.top = `${clickY}px`;
      ring.addEventListener("animationend", (event) => {
        if (event.target === ring) ring.remove();   // ignore the inner ring's event
      });
      document.body.appendChild(ring);
    }

    window.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      cursor.classList.add("is-visible");
      schedulePaint();
    }, { passive: true });

    window.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      pressed = true;
      schedulePaint();
      ripple(event.clientX, event.clientY);
    });

    window.addEventListener("pointerup", () => {
      pressed = false;
      schedulePaint();
    });

    // Hide when the mouse leaves the browser window, show again when it returns
    document.documentElement.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
    document.documentElement.addEventListener("mouseenter", () => cursor.classList.add("is-visible"));
  }


  /* ===== 3. START ===== */
  initPageLoader();
  initCursor();
})();