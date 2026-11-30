/* =============================================================================
   NEON BACKGROUND
   Draws glowing dots and turning hexagons on the <canvas id="neon-bg">.

   How it works:
     1. createShapes()  decides where every dot and hexagon starts
     2. draw()          paints them
     3. move()          shifts them a tiny bit
     4. animate()       repeats steps 2 and 3, about 60 times a second or more
   ========================================================================== */

// Everything is wrapped in a function so these names don't clash with other scripts.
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