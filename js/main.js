/* =============================================================================
   How it works:
     1. createShapes()  decides where every dot and hexagon starts
     2. draw()          paints them
     3. move()          shifts them a tiny bit
     4. animate()       repeats steps 2 and 3, about 60 times a second or more
   ========================================================================== */

(() => {
  "use strict";

  // ---- SETTINGS: change these to adjust the look -----------------------------
  const SETTINGS = {
    areaPerDot: 35000,        // smaller number = more dots
    areaPerHexagon: 180000,   // smaller number = more hexagons
    dotColors: [180, 210],    // colour "hue": 0 red, 120 green, 240 blue
    hexagonColors: [178, 220],
    speed: 1,                 // 0.5 = half speed, 2 = double speed
  };
  // ---------------------------------------------------------------------------

  const canvas = document.getElementById("neon-bg");
  if (!canvas) return;                      // no canvas on this page: stop

  const pen = canvas.getContext("2d");      // the tool used for drawing
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const FULL_CIRCLE = Math.PI * 2;

  let width = 0;
  let height = 0;
  let dots = [];
  let hexagons = [];
  let animationId = 0;

  // A random number between min and max
  const random = (min, max) => min + Math.random() * (max - min);

  // A random item from a list
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function createShapes() {
    const area = width * height;
    const dotCount = Math.min(90, Math.max(20, Math.floor(area / SETTINGS.areaPerDot)));
    const hexagonCount = Math.min(24, Math.max(5, Math.floor(area / SETTINGS.areaPerHexagon)));

    dots = Array.from({ length: dotCount }, () => ({
      x: random(0, width),
      y: random(0, height),
      radius: random(0.9, 2.2),
      moveX: random(-0.18, 0.18),
      moveY: random(-0.12, 0.12),
      blinkSpeed: random(0.001, 0.003),
      blinkStart: random(0, FULL_CIRCLE),
      color: pick(SETTINGS.dotColors),
    }));

    hexagons = Array.from({ length: hexagonCount }, () => ({
      x: random(width * 0.1, width * 0.9),
      y: random(height * 0.1, height * 0.9),
      size: random(26, 64),
      angle: random(0, FULL_CIRCLE),
      turn: random(-0.002, 0.002),
      pulseStart: random(0, FULL_CIRCLE),
      opacity: random(0.08, 0.18),
      color: pick(SETTINGS.hexagonColors),
    }));
  }

  function drawDot(dot, time) {
    // Math.sin goes smoothly up and down, which creates the blinking
    const blink = Math.abs(Math.sin(time * dot.blinkSpeed + dot.blinkStart));
    const color = `hsla(${dot.color}, 100%, 72%, ${0.25 + blink * 0.5})`;

    pen.beginPath();
    pen.arc(dot.x, dot.y, dot.radius, 0, FULL_CIRCLE);
    pen.fillStyle = color;
    pen.shadowColor = color;
    pen.shadowBlur = 10;                    // the glow
    pen.fill();
  }

  function drawHexagon(hexagon, time) {
    const glow = Math.abs(Math.sin(time * 0.001 + hexagon.pulseStart));
    const color = `hsla(${hexagon.color}, 100%, 70%, ${hexagon.opacity + glow * 0.08})`;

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
    pen.clearRect(0, 0, width, height);     // erase the previous picture
    hexagons.forEach((hexagon) => drawHexagon(hexagon, time));
    dots.forEach((dot) => drawDot(dot, time));
  }

  function move() {
    dots.forEach((dot) => {
      dot.x += dot.moveX * SETTINGS.speed;
      dot.y += dot.moveY * SETTINGS.speed;

      // A dot leaving one side comes back on the opposite side
      if (dot.x < -10) dot.x = width + 10;
      if (dot.x > width + 10) dot.x = -10;
      if (dot.y < -10) dot.y = height + 10;
      if (dot.y > height + 10) dot.y = -10;
    });

    hexagons.forEach((hexagon) => {
      hexagon.angle += hexagon.turn * SETTINGS.speed;
    });
  }

  function animate(time) {
    move();
    draw(time);
    animationId = requestAnimationFrame(animate);   // ask for the next frame
  }

  // Start moving, or show one still picture if the visitor prefers no motion
  function start() {
    cancelAnimationFrame(animationId);
    if (reduceMotion.matches) {
      draw(0);
    } else {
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

  window.addEventListener("resize", resize);
  reduceMotion.addEventListener("change", start);

  resize();
  start();
})();












/* Contact form: validation + send without leaving the page.
   Paste into your main JS file, or save as contact-section.js
   and load it with <script src="contact-section.js" defer></script> */

(function () {
  const form = document.getElementById('ts-contact-form');
  if (!form) return;

  const status = document.getElementById('ts-contact-status');
  const button = form.querySelector('.ts-contact__button');
  const buttonText = button.textContent;

  const checks = [
    { id: 'ts-name',    test: (v) => v.trim().length > 0 },
    { id: 'ts-email',   test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    { id: 'ts-message', test: (v) => v.trim().length > 0 },
  ];

  function showStatus(type, text) {
    status.textContent = text;
    status.className = 'ts-contact__status is-' + type;
    status.hidden = false;
  }

  function validate() {
    let firstBad = null;
    checks.forEach(({ id, test }) => {
      const input = document.getElementById(id);
      const error = document.getElementById(id + '-error');
      const ok = test(input.value);
      input.closest('.ts-field').classList.toggle('has-error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok) input.setAttribute('aria-describedby', error.id);
      else input.removeAttribute('aria-describedby');
      error.hidden = ok;
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;
    if (!validate()) return;

    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        showStatus('success', 'Message sent. Thank you! I’ll reply to your email soon.');
      } else {
        throw new Error('Request failed');
      }
    } catch (err) {
      showStatus('error', 'The message could not be sent. Please try again, or email me directly at ta-seen@gmx.com.');
    } finally {
      button.disabled = false;
      button.textContent = buttonText;
    }
  });
})();


/* Highlights tabs: paste at the end of js/main.js.
   One click listener on the menu. CSS does all the animation. */
(() => {
  const menu = document.querySelector(".sc-nav");
  if (!menu) return;

  const tabs = [...menu.querySelectorAll(".sc-tab")];

  function select(tab) {
    tabs.forEach((t) => {
      const isOn = t === tab;
      t.setAttribute("aria-selected", isOn);
      t.tabIndex = isOn ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !isOn;
    });
    // Keep the chosen tab visible when the menu scrolls sideways on phones
    tab.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }

  menu.addEventListener("click", (event) => {
    const tab = event.target.closest(".sc-tab");
    if (tab) select(tab);
  });

  // Keyboard: arrow keys, Home and End move between tabs
  menu.addEventListener("keydown", (event) => {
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
    tabs[next].focus();
    select(tabs[next]);
  });
})();