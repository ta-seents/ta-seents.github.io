/* =============================================================================
   TA-SEEN PORTFOLIO: SCRIPT
   Loaded once from index.html with <script src="js/main.js" defer></script>

   CONTENTS
   1. Footer year
   2. Pause animations that are off screen
   3. Neon background (dots and hexagons)
   4. Contact form
   5. Highlights tabs
   ========================================================================== */

"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


/* -----------------------------------------------------------------------------
   1. FOOTER YEAR
   Replaces document.write(), which blocks the page while it loads.
   -------------------------------------------------------------------------- */
function initYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}


/* -----------------------------------------------------------------------------
   2. PAUSE ANIMATIONS THAT ARE OFF SCREEN
   The glowing cards animate forever. While their section is not visible we add
   the class "is-paused" (see CSS section 11) so the phone does no needless work.
   -------------------------------------------------------------------------- */
function initPauseOffscreen() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-paused", !entry.isIntersecting);
      });
    },
    { rootMargin: "100px 0px" }
  );

  document
    .querySelectorAll(".experience-section, .info-section")
    .forEach((section) => observer.observe(section));
}


/* -----------------------------------------------------------------------------
   3. NEON BACKGROUND
     createShapes()  decides where every dot and hexagon starts
     draw()          paints them
     move()          shifts them a tiny bit
     animate()       repeats, once per screen refresh
   Movement uses elapsed time, so speed is the same on 60 Hz and 120 Hz screens.
   Phones draw at 30 frames a second, which looks the same here but saves battery.
   -------------------------------------------------------------------------- */
function initNeonBackground() {
  const canvas = document.getElementById("neon-bg");
  if (!canvas) return;

  // ---- SETTINGS: change these to adjust the look ----
  const SETTINGS = {
    areaPerDot: 35000,        // smaller number = more dots
    areaPerHexagon: 180000,   // smaller number = more hexagons
    dotColors: [180, 210],    // colour "hue": 0 red, 120 green, 240 blue
    hexagonColors: [178, 220],
    speed: 1,                 // 0.5 = half speed, 2 = double speed
  };
  // ---------------------------------------------------

  const pen = canvas.getContext("2d");
  const smallScreen = window.matchMedia("(max-width: 39.99rem), (pointer: coarse)");
  const FULL_CIRCLE = Math.PI * 2;
  const FRAME_MS = 1000 / 60;

  let width = 0;
  let height = 0;
  let dots = [];
  let hexagons = [];
  let animationId = 0;
  let resizeId = 0;
  let lastTime = 0;

  const random = (min, max) => min + Math.random() * (max - min);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function createShapes() {
    const area = width * height;
    const scale = smallScreen.matches ? 0.6 : 1;   // fewer shapes on phones
    const dotCount = Math.round(Math.min(90, Math.max(20, area / SETTINGS.areaPerDot)) * scale);
    const hexagonCount = Math.round(Math.min(24, Math.max(5, area / SETTINGS.areaPerHexagon)) * scale);

    dots = Array.from({ length: dotCount }, () => ({
      x: random(0, width),
      y: random(0, height),
      radius: random(0.9, 2.2),
      moveX: random(-0.18, 0.18),
      moveY: random(-0.12, 0.12),
      blinkSpeed: random(0.001, 0.003),
      blinkStart: random(0, FULL_CIRCLE),
      hue: pick(SETTINGS.dotColors),
    }));

    hexagons = Array.from({ length: hexagonCount }, () => ({
      x: random(width * 0.1, width * 0.9),
      y: random(height * 0.1, height * 0.9),
      size: random(26, 64),
      angle: random(0, FULL_CIRCLE),
      turn: random(-0.002, 0.002),
      pulseStart: random(0, FULL_CIRCLE),
      opacity: random(0.08, 0.18),
      hue: pick(SETTINGS.hexagonColors),
    }));
  }

  function drawDot(dot, time) {
    // Math.sin goes smoothly up and down, which makes the blinking
    const blink = Math.abs(Math.sin(time * dot.blinkSpeed + dot.blinkStart));
    const color = `hsla(${dot.hue}, 100%, 72%, ${0.25 + blink * 0.5})`;

    pen.beginPath();
    pen.arc(dot.x, dot.y, dot.radius, 0, FULL_CIRCLE);
    pen.fillStyle = color;
    pen.shadowColor = color;
    pen.shadowBlur = 10;
    pen.fill();
  }

  function drawHexagon(hexagon, time) {
    const glow = Math.abs(Math.sin(time * 0.001 + hexagon.pulseStart));
    const color = `hsla(${hexagon.hue}, 100%, 70%, ${hexagon.opacity + glow * 0.08})`;

    pen.beginPath();
    for (let corner = 0; corner < 6; corner += 1) {
      const angle = hexagon.angle + (FULL_CIRCLE / 6) * corner;
      pen.lineTo(
        hexagon.x + Math.cos(angle) * hexagon.size,
        hexagon.y + Math.sin(angle) * hexagon.size
      );
    }
    pen.closePath();
    pen.strokeStyle = color;
    pen.lineWidth = 1.2;
    pen.shadowColor = color;
    pen.shadowBlur = 12;
    pen.stroke();
  }

  function draw(time) {
    pen.clearRect(0, 0, width, height);
    hexagons.forEach((hexagon) => drawHexagon(hexagon, time));
    dots.forEach((dot) => drawDot(dot, time));
  }

  // "step" is 1 for a 60 fps frame, 2 for a 30 fps frame, and so on
  function move(step) {
    const amount = SETTINGS.speed * step;

    dots.forEach((dot) => {
      dot.x += dot.moveX * amount;
      dot.y += dot.moveY * amount;

      // A dot leaving one side comes back on the opposite side
      if (dot.x < -10) dot.x = width + 10;
      else if (dot.x > width + 10) dot.x = -10;
      if (dot.y < -10) dot.y = height + 10;
      else if (dot.y > height + 10) dot.y = -10;
    });

    hexagons.forEach((hexagon) => {
      hexagon.angle += hexagon.turn * amount;
    });
  }

  function animate(time) {
    animationId = requestAnimationFrame(animate);

    const frameGap = smallScreen.matches ? 1000 / 30 : 0;
    const elapsed = time - lastTime;
    if (elapsed < frameGap) return;           // skip this frame

    // Cap the step so a tab that was asleep doesn't make the dots jump
    move(Math.min(elapsed / FRAME_MS, 4));
    draw(time);
    lastTime = time;
  }

  // Start moving, or show one still picture if the visitor prefers no motion
  function start() {
    cancelAnimationFrame(animationId);
    if (reduceMotion.matches) {
      draw(0);
    } else {
      lastTime = performance.now();
      animationId = requestAnimationFrame(animate);
    }
  }

  // Make the canvas match the screen size
  function resize() {
    const sharpness = Math.min(window.devicePixelRatio || 1, 2);
    const oldWidth = width;

    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * sharpness;
    canvas.height = height * sharpness;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);

    // Phones change the height while scrolling, so only make new shapes
    // when the width changes (for example when the phone is rotated).
    if (width !== oldWidth) createShapes();

    // Resizing erases the canvas, so redraw the still picture if needed
    if (reduceMotion.matches) draw(0);
  }

  // Wait for the next frame, so a burst of resize events runs resize() once
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeId);
    resizeId = requestAnimationFrame(resize);
  });
  reduceMotion.addEventListener("change", start);

  resize();
  start();
}


/* -----------------------------------------------------------------------------
   4. CONTACT FORM
   Checks the fields, then sends the message without leaving the page.
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("ts-contact-form");
  if (!form) return;

  const status = document.getElementById("ts-contact-status");
  const button = form.querySelector(".ts-contact__button");
  const buttonText = button.textContent;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // One entry per required field
  const fields = [
    { id: "ts-name",    isValid: (value) => value.trim() !== "" },
    { id: "ts-email",   isValid: (value) => EMAIL.test(value.trim()) },
    { id: "ts-message", isValid: (value) => value.trim() !== "" },
  ].map((field) => {
    const input = document.getElementById(field.id);
    return {
      ...field,
      input,
      error: document.getElementById(`${field.id}-error`),
      wrapper: input.closest(".ts-field"),
    };
  });

  function showStatus(type, text) {
    status.textContent = text;
    status.className = `ts-contact__status is-${type}`;
    status.hidden = false;
  }

  // Shows or clears the error for one field. Returns true when the field is fine.
  function check(field) {
    const ok = field.isValid(field.input.value);
    field.wrapper.classList.toggle("has-error", !ok);
    field.input.setAttribute("aria-invalid", String(!ok));
    field.error.hidden = ok;
    if (ok) field.input.removeAttribute("aria-describedby");
    else field.input.setAttribute("aria-describedby", field.error.id);
    return ok;
  }

  // Once a field shows an error, re-check it while the visitor fixes it
  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.wrapper.classList.contains("has-error")) check(field);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.hidden = true;

    // Check every field (no early exit) so all errors show at once
    const firstBad = fields.filter((field) => !check(field))[0];
    if (firstBad) {
      firstBad.input.focus();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);

      form.reset();
      showStatus("success", "Message sent. Thank you! I’ll reply to your email soon.");
    } catch (error) {
      showStatus("error", "The message could not be sent. Please try again, or email me directly at ta-seen@gmx.com.");
    } finally {
      button.disabled = false;
      button.textContent = buttonText;
    }
  });
}


/* =============================================================================
   STICKY HIGHLIGHTS: paste at the end of js/main.js
   1. Tabs (click, arrow keys, Home, End)
   2. Adds "is-stuck" to the menu while it is stuck under the header
   3. After a tab change, brings the section back into view if you had
      scrolled past its top (a shorter tab would leave you below the content)
   ========================================================================== */
(() => {
  const section = document.querySelector(".hl-section");
  if (!section) return;

  const nav = section.querySelector(".hl-nav");
  const sentinel = section.querySelector(".hl-sentinel");
  const tabs = [...nav.querySelectorAll(".hl-tab")];
  const header = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const headerHeight = () => (header ? header.offsetHeight : 0);
  const behavior = () => (reduceMotion.matches ? "auto" : "smooth");

  /* ---------- 1. Tabs ---------- */
  function select(tab) {
    tabs.forEach((item) => {
      const isOn = item === tab;
      item.setAttribute("aria-selected", String(isOn));
      item.tabIndex = isOn ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !isOn;
    });

    // Slide the menu sideways so the chosen tab is centred (menu only, not the page)
    const offset =
      tab.getBoundingClientRect().left -
      nav.getBoundingClientRect().left -
      (nav.clientWidth - tab.offsetWidth) / 2;
    nav.scrollBy({ left: offset, behavior: behavior() });

    // If the top of the section is above the header, scroll back to it
    const top = section.getBoundingClientRect().top;
    if (top < headerHeight()) {
      window.scrollTo({
        top: window.scrollY + top - headerHeight(),
        behavior: behavior(),
      });
    }
  }

  nav.addEventListener("click", (event) => {
    const tab = event.target.closest(".hl-tab");
    if (tab) select(tab);
  });

  nav.addEventListener("keydown", (event) => {
    const now = tabs.indexOf(document.activeElement);
    if (now < 0) return;

    const next = {
      ArrowRight: (now + 1) % tabs.length,
      ArrowLeft: (now - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus({ preventScroll: true });
    select(tabs[next]);
  });

  /* ---------- 2. "is-stuck" styling ---------- */
  // The sentinel sits just above the menu. Once it has scrolled up behind the
  // header, the menu is stuck.
  if ("IntersectionObserver" in window && sentinel) {
    new IntersectionObserver(
      ([entry]) => {
        const above = entry.boundingClientRect.top < headerHeight();
        nav.classList.toggle("is-stuck", !entry.isIntersecting && above);
      },
      { rootMargin: `-${headerHeight()}px 0px 0px 0px` }
    ).observe(sentinel);
  }
})();