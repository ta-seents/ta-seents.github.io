
(() => {
  "use strict";

  const canvas = document.getElementById("neon-bg");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const state = {
    width: 0,
    height: 0,
    pixelRatio: 1,
    particles: [],
    hexagons: [],
    animationFrame: 0,
    isRunning: false,
  };

  const random = (min, max) =>
    Math.random() * (max - min) + min;

  function createScene() {
    const area = state.width * state.height;

    const particleCount = Math.min(
      90,
      Math.max(20, Math.floor(area / 35000))
    );

    const hexagonCount = Math.min(
      24,
      Math.max(5, Math.floor(area / 180000))
    );

    state.particles = Array.from(
      { length: particleCount },
      () => ({
        x: random(0, state.width),
        y: random(0, state.height),
        radius: random(0.9, 2.2),
        velocityX: random(-0.18, 0.18),
        velocityY: random(-0.12, 0.12),
        blinkSpeed: random(0.012, 0.03),
        blinkPhase: random(0, Math.PI * 2),
        hue: Math.random() > 0.5 ? 180 : 210,
      })
    );

    state.hexagons = Array.from(
      { length: hexagonCount },
      () => ({
        x: random(state.width * 0.1, state.width * 0.9),
        y: random(state.height * 0.1, state.height * 0.9),
        size: random(26, 64),
        angle: random(0, Math.PI * 2),
        rotation: random(-0.002, 0.002),
        pulse: random(0, Math.PI * 2),
        pulseSpeed: random(0.0001, 0.0004),
        alpha: random(0.08, 0.18),
        hue: Math.random() > 0.5 ? 178 : 220,
      })
    );
  }

  function resizeCanvas() {
    state.pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    state.width = window.innerWidth;
    state.height = window.innerHeight;

    canvas.width = Math.round(
      state.width * state.pixelRatio
    );

    canvas.height = Math.round(
      state.height * state.pixelRatio
    );

    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;

    context.setTransform(
      state.pixelRatio,
      0,
      0,
      state.pixelRatio,
      0,
      0
    );

    createScene();
    drawBackground();
  }

  function drawBackground() {
    context.clearRect(
      0,
      0,
      state.width,
      state.height
    );

    const gradient = context.createRadialGradient(
      state.width * 0.5,
      state.height * 0.5,
      0,
      state.width * 0.5,
      state.height * 0.5,
      Math.max(state.width, state.height) * 0.75
    );

    gradient.addColorStop(
      0,
      "rgba(255, 255, 255, 0.015)"
    );

    gradient.addColorStop(
      1,
      "rgba(0, 0, 0, 0)"
    );

    context.fillStyle = gradient;

    context.fillRect(
      0,
      0,
      state.width,
      state.height
    );
  }

  function drawParticle(particle, time) {
    const blink =
      0.25 +
      0.75 *
        Math.abs(
          Math.sin(
            time * particle.blinkSpeed +
            particle.blinkPhase
          )
        );

    const alpha = 0.1 + blink * 0.65;

    const glow =
      `hsla(${particle.hue}, 100%, 70%, ${alpha})`;

    context.beginPath();

    context.fillStyle =
      `hsla(${particle.hue}, 100%, 72%, ${alpha})`;

    context.shadowColor = glow;
    context.shadowBlur = 10;

    context.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    context.fill();
    context.shadowBlur = 0;
  }

  function drawHexagon(hexagon, time) {
    const pulse =
      0.85 +
      0.15 *
        Math.sin(
          time * hexagon.pulseSpeed +
          hexagon.pulse
        );

    const size = hexagon.size * pulse;

    const alpha =
      hexagon.alpha +
      0.08 *
        Math.abs(
          Math.sin(
            time * 0.001 +
            hexagon.pulse
          )
        );

    context.save();

    context.translate(hexagon.x, hexagon.y);
    context.rotate(hexagon.angle);
    context.beginPath();

    for (let index = 0; index < 6; index += 1) {
      const angle =
        (Math.PI / 3) * index - Math.PI / 6;

      const x = Math.cos(angle) * size;
      const y = Math.sin(angle) * size;

      if (index === 0) {
        context.moveTo(x, y);
      } else {
        context.lineTo(x, y);
      }
    }

    context.closePath();

    context.strokeStyle =
      `hsla(${hexagon.hue}, 100%, 70%, ${alpha})`;

    context.lineWidth = 1.2;
    context.shadowColor = context.strokeStyle;
    context.shadowBlur = 12;

    context.stroke();
    context.restore();
  }

  function updateScene() {
    for (const particle of state.particles) {
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;

      if (particle.x < -10) {
        particle.x = state.width + 10;
      }

      if (particle.x > state.width + 10) {
        particle.x = -10;
      }

      if (particle.y < -10) {
        particle.y = state.height + 10;
      }

      if (particle.y > state.height + 10) {
        particle.y = -10;
      }
    }

    for (const hexagon of state.hexagons) {
      hexagon.angle += hexagon.rotation;

      hexagon.x +=
        Math.sin(hexagon.pulse * 0.1) * 0.02;

      hexagon.y +=
        Math.cos(hexagon.pulse * 0.1) * 0.02;

      hexagon.pulse += 0.01;
    }
  }

  function animate(time) {
    if (
      !state.isRunning ||
      document.hidden ||
      reducedMotion.matches
    ) {
      state.animationFrame = 0;
      return;
    }

    drawBackground();
    updateScene();

    for (const hexagon of state.hexagons) {
      drawHexagon(hexagon, time);
    }

    for (const particle of state.particles) {
      drawParticle(particle, time);
    }

    state.animationFrame =
      window.requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (
      reducedMotion.matches ||
      document.hidden ||
      state.animationFrame
    ) {
      return;
    }

    state.isRunning = true;

    state.animationFrame =
      window.requestAnimationFrame(animate);
  }

  function stopAnimation() {
    state.isRunning = false;

    if (state.animationFrame) {
      window.cancelAnimationFrame(
        state.animationFrame
      );

      state.animationFrame = 0;
    }
  }

  resizeCanvas();

  if (!reducedMotion.matches) {
    startAnimation();
  }

  window.addEventListener(
    "resize",
    resizeCanvas,
    { passive: true }
  );

  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    }
  );

  reducedMotion.addEventListener?.(
    "change",
    () => {
      if (reducedMotion.matches) {
        stopAnimation();
        drawBackground();
      } else {
        startAnimation();
      }
    }
  );
})();
