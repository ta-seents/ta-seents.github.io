/* =============================================================================
   TA-SEEN PORTFOLIO: SCRIPT
   Loaded once from index.html with <script src="js/main.js" defer></script>

   CONTENTS
   1. Footer year
   2. Pause animations that are off screen
   3. Neon background (dots, roaming dots and hexagons)
   4. Contact form
   5. Highlights tabs
   6. Start everything (put // in front of a line to switch that part off)
   ========================================================================== */

"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


/* ===== 1. FOOTER YEAR ===== */
function initYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}


/* ===== 2. PAUSE ANIMATIONS THAT ARE OFF SCREEN
   The glowing cards animate forever. While their section is not visible we add
   the class "is-paused" (CSS section 11) so the phone does no needless work. ===== */
function initPauseOffscreen() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-paused", !entry.isIntersecting)),
    { rootMargin: "100px 0px" }
  );

  document.querySelectorAll(".experience-section, .info-section").forEach((section) => observer.observe(section));
}


/* ===== 3. NEON BACKGROUND
   createShapes() decides where every dot and hexagon starts, draw() paints them,
   move() shifts them a tiny bit, animate() repeats once per screen refresh.
   Speed uses elapsed time, so it is the same on 60 Hz and 120 Hz screens.
   Phones draw at 30 frames a second: looks the same, saves battery.
   Glows are small pre-made pictures, not shadowBlur (shadowBlur is very slow). ===== */
function initNeonBackground() {
  const canvas = document.getElementById("neon-bg");
  if (!canvas) return;

  // ---- SETTINGS: change these to adjust the look ----
  const SETTINGS = {
    hexagonStyle: "filled",  // "outline" = lines only | "filled" = full hexagons
                              // (can also be set in the page: <html data-hex-style="filled">)
    areaPerDot: 150000,        // smaller number = more dots
    areaPerHexagon: 180000,   // smaller number = more hexagons
    roamingDots: 0,           // a few extra dots that travel around (phones show half)
    // Colours are "hue" numbers RELATIVE to --hue-accent in css/theme.css,
    // so changing the theme hue recolours the background too.
    dotColors: [8, 38],
    hexagonColors: [6, 48],
    speed: 1,                 // 0.5 = half speed, 2 = double speed
    brightness: 0.3,          // 1 = original brightness, lower = dimmer (very dark look)
  };
  // ---------------------------------------------------

  const pen = canvas.getContext("2d");
  const smallScreen = window.matchMedia("(max-width: 39.99rem), (pointer: coarse)");
  const TAU = Math.PI * 2;
  const FRAME_MS = 1000 / 60;
  const GLOW = 6;   // glow radius in pixels

  // The theme hue is read once when the page loads (reload after changing it)
  const themeStyle = getComputedStyle(document.documentElement);
  const themeHue = parseFloat(themeStyle.getPropertyValue("--hue-accent")) || 172;
  const parsedSat = parseFloat(themeStyle.getPropertyValue("--sat-accent"));   // 0% = black / white / grey
  const themeSat = Number.isNaN(parsedSat) ? 100 : parsedSat;

  const hexStyle = () => document.documentElement.dataset.hexStyle || SETTINGS.hexagonStyle;

  let width = 0, height = 0, dots = [], roamers = [], hexagons = [], animationId = 0, resizeId = 0, lastTime = 0;

  const random = (min, max) => min + Math.random() * (max - min);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  // One soft glow picture per colour, made once and reused by every dot
  const glows = {};
  function glowFor(hue) {
    if (glows[hue]) return glows[hue];
    const picture = document.createElement("canvas");
    picture.width = picture.height = GLOW * 2;
    const ctx = picture.getContext("2d");
    const fade = ctx.createRadialGradient(GLOW, GLOW, 0, GLOW, GLOW, GLOW);
    fade.addColorStop(0, `hsla(${hue}, ${themeSat}%, 72%, 1)`);
    fade.addColorStop(1, `hsla(${hue}, ${themeSat}%, 72%, 0)`);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, GLOW * 2, GLOW * 2);
    return (glows[hue] = picture);
  }

  function createShapes() {
    const area = width * height;
    const scale = smallScreen.matches ? 0.6 : 1;   // fewer shapes on phones
    const dotCount = Math.round(Math.min(90, Math.max(20, area / SETTINGS.areaPerDot)) * scale);
    const hexagonCount = Math.round(Math.min(24, Math.max(5, area / SETTINGS.areaPerHexagon)) * scale);
    const roamerCount = Math.round(SETTINGS.roamingDots * (smallScreen.matches ? 0.5 : 1));

    dots = Array.from({ length: dotCount }, () => {
      const hue = themeHue + pick(SETTINGS.dotColors);
      return {
        x: random(0, width),
        y: random(0, height),
        radius: random(0.9, 2.2),
        moveX: random(-0.18, 0.18),
        moveY: random(-0.12, 0.12),
        blinkSpeed: random(0.001, 0.003),
        blinkStart: random(0, TAU),
        color: `hsl(${hue}, ${themeSat}%, 72%)`,
        glow: glowFor(hue),
      };
    });

    // Roaming dots: faster, steady (no blinking), and they slowly change direction
    roamers = Array.from({ length: roamerCount }, () => {
      const hue = themeHue + pick(SETTINGS.dotColors);
      return {
        x: random(0, width),
        y: random(0, height),
        radius: random(2, 3),
        angle: random(0, TAU),
        speed: random(0.35, 0.7),
        turn: random(-0.015, 0.015),
        color: `hsl(${hue}, ${themeSat}%, 72%)`,
        glow: glowFor(hue),
      };
    });

    hexagons = Array.from({ length: hexagonCount }, () => ({
      x: random(width * 0.1, width * 0.9),
      y: random(height * 0.1, height * 0.9),
      size: random(26, 64),
      angle: random(0, TAU),
      turn: random(-0.002, 0.002),
      pulseStart: random(0, TAU),
      opacity: random(0.08, 0.18),
      color: `hsl(${themeHue + pick(SETTINGS.hexagonColors)}, ${themeSat}%, 70%)`,
    }));
  }

  function drawDot(dot, time) {
    // Math.sin goes smoothly up and down, which makes the blinking
    const blink = Math.abs(Math.sin(time * dot.blinkSpeed + dot.blinkStart));
    const alpha = (0.25 + blink * 0.5) * SETTINGS.brightness;

    pen.globalAlpha = alpha * 0.6;
    pen.drawImage(dot.glow, dot.x - GLOW, dot.y - GLOW);   // soft glow
    pen.globalAlpha = alpha;
    pen.fillStyle = dot.color;
    pen.beginPath();
    pen.arc(dot.x, dot.y, dot.radius, 0, TAU);              // bright centre
    pen.fill();
  }

  function drawRoamer(dot) {
    const alpha = 0.85 * SETTINGS.brightness;

    pen.globalAlpha = alpha * 0.6;
    pen.drawImage(dot.glow, dot.x - GLOW * 1.5, dot.y - GLOW * 1.5, GLOW * 3, GLOW * 3);   // bigger soft glow
    pen.globalAlpha = alpha;
    pen.fillStyle = dot.color;
    pen.beginPath();
    pen.arc(dot.x, dot.y, dot.radius, 0, TAU);
    pen.fill();
  }

  function drawHexagon(hexagon, time) {
    const glow = Math.abs(Math.sin(time * 0.001 + hexagon.pulseStart));
    const alpha = (hexagon.opacity + glow * 0.08) * SETTINGS.brightness;

    pen.beginPath();
    for (let corner = 0; corner < 6; corner += 1) {
      const angle = hexagon.angle + (TAU / 6) * corner;
      pen.lineTo(hexagon.x + Math.cos(angle) * hexagon.size, hexagon.y + Math.sin(angle) * hexagon.size);
    }
    pen.closePath();

    // "filled" style: a soft solid hexagon behind the lines
    if (hexStyle() === "filled") {
      pen.fillStyle = hexagon.color;
      pen.globalAlpha = alpha * 0.55;
      pen.fill();
    }

    pen.strokeStyle = hexagon.color;
    pen.globalAlpha = alpha * 0.4;
    pen.lineWidth = 6;
    pen.stroke();                                           // soft glow
    pen.globalAlpha = alpha;
    pen.lineWidth = 1.2;
    pen.stroke();                                           // sharp line
  }

  function draw(time) {
    pen.clearRect(0, 0, width, height);
    hexagons.forEach((hexagon) => drawHexagon(hexagon, time));
    dots.forEach((dot) => drawDot(dot, time));
    roamers.forEach(drawRoamer);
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

    roamers.forEach((dot) => {
      // Now and then pick a new gentle curve, so the path wanders
      if (Math.random() < 0.01 * step) dot.turn = random(-0.025, 0.025);
      dot.angle += dot.turn * amount;
      dot.x += Math.cos(dot.angle) * dot.speed * amount;
      dot.y += Math.sin(dot.angle) * dot.speed * amount;

      if (dot.x < -10) dot.x = width + 10;
      else if (dot.x > width + 10) dot.x = -10;
      if (dot.y < -10) dot.y = height + 10;
      else if (dot.y > height + 10) dot.y = -10;
    });

    hexagons.forEach((hexagon) => { hexagon.angle += hexagon.turn * amount; });
  }

  function animate(time) {
    animationId = requestAnimationFrame(animate);

    const elapsed = time - lastTime;
    if (elapsed < (smallScreen.matches ? 28 : 0)) return;   // phones: skip every other frame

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

  // Switch the hexagon style at any time, e.g. in the browser console:
  //   setHexagonStyle("filled")   or   setHexagonStyle("outline")
  window.setHexagonStyle = (style) => {
    document.documentElement.dataset.hexStyle = style === "filled" ? "filled" : "outline";
    if (reduceMotion.matches) draw(0);
  };

  resize();
  start();
}


/* ===== 4. CONTACT FORM
   Checks the fields, then sends the message without leaving the page. ===== */
function initContactForm() {
  const form = document.getElementById("ts-contact-form");
  if (!form) return;

  const status = document.getElementById("ts-contact-status");
  const button = form.querySelector(".ts-contact__button");
  const buttonText = button.textContent;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const filled = (value) => value.trim() !== "";

  // One entry per required field: its id and the rule it must pass
  const fields = [
    ["ts-name", filled],
    ["ts-email", (value) => EMAIL.test(value.trim())],
    ["ts-message", filled],
  ].map(([id, isValid]) => {
    const input = document.getElementById(id);
    return { isValid, input, error: document.getElementById(`${id}-error`), wrapper: input.closest(".ts-field") };
  });

  function showStatus(type, text) {
    status.textContent = text;
    status.className = `ts-contact__status is-${type}`;
    status.hidden = false;
  }

  // Shows or clears the error for one field. Returns true when the field is fine.
  function check({ isValid, input, error, wrapper }) {
    const ok = isValid(input.value);
    wrapper.classList.toggle("has-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    error.hidden = ok;
    if (ok) input.removeAttribute("aria-describedby");
    else input.setAttribute("aria-describedby", error.id);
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
    if (firstBad) return firstBad.input.focus();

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


/* ===== 5. HIGHLIGHTS TABS
   a) Tabs: click, arrow keys, Home, End
   b) Adds "is-stuck" to the menu while it is stuck under the header
   c) After a tab change, brings the section back into view if you had scrolled
      past its top (a shorter tab would leave you below the content)
   NOTE: needs the tab markup (.hl-nav, .hl-tab, .hl-sentinel, .hl-panel).
   The current Work section has none, so this safely does nothing until you add it back. ===== */
function initHighlights() {
  const section = document.querySelector(".hl-section");
  const nav = section && section.querySelector(".hl-nav");
  if (!section || !nav) return;

  const sentinel = section.querySelector(".hl-sentinel");
  const tabs = [...nav.querySelectorAll(".hl-tab")];
  const header = document.querySelector(".site-header");

  const headerHeight = () => (header ? header.offsetHeight : 0);
  const behavior = () => (reduceMotion.matches ? "auto" : "smooth");

  /* ---------- a) Tabs ---------- */
  function select(tab) {
    tabs.forEach((item) => {
      const isOn = item === tab;
      item.setAttribute("aria-selected", String(isOn));
      item.tabIndex = isOn ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !isOn;
    });

    // Slide the menu sideways so the chosen tab is centred (menu only, not the page)
    const offset =
      tab.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - tab.offsetWidth) / 2;
    nav.scrollBy({ left: offset, behavior: behavior() });

    // If the top of the section is above the header, scroll back to it
    const top = section.getBoundingClientRect().top;
    if (top < headerHeight()) {
      window.scrollTo({ top: window.scrollY + top - headerHeight(), behavior: behavior() });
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

  /* ---------- b) "is-stuck" styling ----------
     The sentinel sits just above the menu. Once it has scrolled up behind the
     header, the menu is stuck. */
  if ("IntersectionObserver" in window && sentinel) {
    new IntersectionObserver(
      ([entry]) => {
        const above = entry.boundingClientRect.top < headerHeight();
        nav.classList.toggle("is-stuck", !entry.isIntersecting && above);
      },
      { rootMargin: `-${headerHeight()}px 0px 0px 0px` }
    ).observe(sentinel);
  }
}


/* ===== 6. START EVERYTHING
   The script is loaded with "defer", so the page is ready when these run.
   Put // in front of a line to switch that part off. ===== */
initYear();
initPauseOffscreen();
initNeonBackground();
initContactForm();
initHighlights();