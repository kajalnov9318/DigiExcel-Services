const STREAM_TOKENS = ['01', '10', '0F', 'A4', '7C', 'E2', '11', '00', '9B', '4D'];

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/* ==========================================================================
   1. Pure Vanilla JS Hero Digital Data Stream Canvas
   ========================================================================== */
export function initHeroDataStream(canvas, prefersReducedMotion = false) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const parent = canvas.parentElement;
  if (!ctx || !parent) return () => {};

  let width = parent.clientWidth || 1200;
  let height = parent.clientHeight || 640;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const setupSize = () => {
    width = Math.max(100, parent.clientWidth);
    height = Math.max(100, parent.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  setupSize();

  const buildLanes = () => {
    const cols = Math.max(12, Math.floor(width / 48));
    const lanes = [];
    for (let i = 0; i < cols; i++) {
      lanes.push({
        x: i * 48 + 24,
        y: ((i * 137) % Math.max(200, height)) - 140,
        speed: 44 + (i % 5) * 18,
        length: 90 + (i % 4) * 42,
        width: i % 3 === 0 ? 1.75 : 1.15,
        isCoral: i % 4 === 1,
        alpha: i % 2 === 0 ? 0.42 : 0.28,
        glyphSpeed: 0.35 + (i % 3) * 0.15,
        seed: i * 17,
      });
    }
    return lanes;
  };

  const buildHorizontalPulses = () => {
    const rows = Math.max(4, Math.floor(height / 96));
    const pulses = [];
    for (let r = 0; r < rows; r++) {
      pulses.push({
        x: ((r * 260) % Math.max(400, width)) - 180,
        y: 48 + r * 96,
        speed: 75 + (r % 3) * 28,
        length: 110 + (r % 3) * 45,
        isCoral: r % 2 === 0,
      });
    }
    return pulses;
  };

  let lanes = buildLanes();
  let hPulses = buildHorizontalPulses();

  const drawFrame = (dt, totalTime) => {
    ctx.clearRect(0, 0, width, height);
    ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';

    for (let i = 0; i < lanes.length; i++) {
      const lane = lanes[i];
      if (!prefersReducedMotion) {
        lane.y += lane.speed * dt;
        if (lane.y - lane.length > height + 40) {
          lane.y = -40;
        }
      }

      ctx.strokeStyle = 'rgba(129, 140, 248, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lane.x, 0);
      ctx.lineTo(lane.x, height);
      ctx.stroke();

      const tailY = lane.y - lane.length;
      const grad = ctx.createLinearGradient(lane.x, tailY, lane.x, lane.y);
      if (lane.isCoral) {
        grad.addColorStop(0, 'rgba(255, 88, 33, 0)');
        grad.addColorStop(0.65, `rgba(255, 88, 33, ${lane.alpha * 0.7})`);
        grad.addColorStop(1, `rgba(255, 140, 97, ${Math.min(0.85, lane.alpha + 0.3)})`);
      } else {
        grad.addColorStop(0, 'rgba(28, 182, 246, 0)');
        grad.addColorStop(0.65, `rgba(56, 189, 248, ${lane.alpha * 0.65})`);
        grad.addColorStop(1, `rgba(165, 243, 252, ${Math.min(0.8, lane.alpha + 0.25)})`);
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = lane.width;
      ctx.beginPath();
      ctx.moveTo(lane.x, tailY);
      ctx.lineTo(lane.x, lane.y);
      ctx.stroke();

      ctx.fillStyle = lane.isCoral
        ? 'rgba(255, 140, 97, 0.85)'
        : 'rgba(125, 211, 252, 0.85)';
      ctx.beginPath();
      ctx.arc(lane.x, lane.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      const tokenStep = Math.floor(totalTime * lane.glyphSpeed * 4 + lane.seed);
      for (let t = 0; t < 3; t++) {
        const ty = lane.y - 16 - t * 24;
        if (ty > 8 && ty < height - 8) {
          const token = STREAM_TOKENS[(tokenStep + t) % STREAM_TOKENS.length];
          const tAlpha = (1 - t * 0.3) * 0.34;
          ctx.fillStyle = lane.isCoral
            ? `rgba(255, 140, 97, ${tAlpha})`
            : `rgba(147, 197, 253, ${tAlpha})`;
          ctx.fillText(token, lane.x + 12, ty);
        }
      }
    }

    for (let r = 0; r < hPulses.length; r++) {
      const hp = hPulses[r];
      if (!prefersReducedMotion) {
        hp.x += hp.speed * dt;
        if (hp.x - hp.length > width + 40) {
          hp.x = -40;
        }
      }

      const tailX = hp.x - hp.length;
      const hGrad = ctx.createLinearGradient(tailX, hp.y, hp.x, hp.y);
      if (hp.isCoral) {
        hGrad.addColorStop(0, 'rgba(255, 88, 33, 0)');
        hGrad.addColorStop(0.7, 'rgba(255, 88, 33, 0.25)');
        hGrad.addColorStop(1, 'rgba(255, 140, 97, 0.65)');
      } else {
        hGrad.addColorStop(0, 'rgba(28, 182, 246, 0)');
        hGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.25)');
        hGrad.addColorStop(1, 'rgba(186, 230, 253, 0.6)');
      }

      ctx.strokeStyle = hGrad;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(tailX, hp.y);
      ctx.lineTo(hp.x, hp.y);
      ctx.stroke();

      ctx.fillStyle = hp.isCoral
        ? 'rgba(255, 140, 97, 0.78)'
        : 'rgba(125, 211, 252, 0.78)';
      ctx.fillRect(hp.x - 2, hp.y - 1.5, 4, 3);
    }
  };

  const handleResize = () => {
    setupSize();
    lanes = buildLanes();
    hPulses = buildHorizontalPulses();
    if (prefersReducedMotion) drawFrame(0.016, 0);
  };
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(parent);
  window.addEventListener('resize', handleResize, { passive: true });

  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let isPaused = false;
  let disposed = false;

  const animate = (now) => {
    if (disposed) return;
    if (!isPaused) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      drawFrame(dt, elapsed);
    } else {
      lastTime = now;
    }
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const onVisibility = () => {
    isPaused = document.hidden;
    lastTime = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);

  if (prefersReducedMotion) {
    drawFrame(0, 0);
  } else {
    rafId = requestAnimationFrame(animate);
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}

/* ==========================================================================
   2. Pure Vanilla JS Animated In-Place Hero Robot (Transparent Canvas)
   ========================================================================== */
export function initHeroRobot(canvas, prefersReducedMotion = false) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const parent = canvas.parentElement;
  if (!ctx || !parent) return () => {};

  let width = parent.clientWidth || 500;
  let height = parent.clientHeight || 480;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const setupSize = () => {
    width = Math.max(100, parent.clientWidth);
    height = Math.max(180, parent.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  setupSize();

  let pointerNormX = 0;
  let pointerNormY = 0;
  let smoothLookX = 0;
  let smoothLookY = 0;
  let isDragging = false;
  let dragMoved = false;
  let prevX = 0;
  let dragTilt = 0;
  let currentDragTilt = 0;
  let waveTimer = 0;

  const onPointerDown = (e) => {
    isDragging = true;
    dragMoved = false;
    prevX = e.clientX;
    canvas.style.cursor = 'grabbing';
  };

  const onPointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerNormX = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2);
      pointerNormY = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1.2, 1.2);
    }
    if (isDragging) {
      const dx = e.clientX - prevX;
      if (Math.abs(dx) > 3) dragMoved = true;
      dragTilt = clamp(dragTilt + dx * 0.004, -0.35, 0.35);
      prevX = e.clientX;
    }
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    canvas.style.cursor = 'pointer';
    if (!dragMoved && !prefersReducedMotion) {
      waveTimer = 1.9;
    }
  };

  const onPointerLeave = () => {
    isDragging = false;
    pointerNormX = 0;
    pointerNormY = 0;
    canvas.style.cursor = 'pointer';
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerLeave);

  const drawArmorGradient = (x, y, w, h) => {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.55, '#eef3fc');
    g.addColorStop(1, '#cfd9ee');
    return g;
  };

  const drawIndigoGradient = (x, y, w, h) => {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#27179f');
    g.addColorStop(0.5, '#0f0366');
    g.addColorStop(1, '#060138');
    return g;
  };

  const drawArm = (side, shoulderX, shoulderY, upperAngle, elbowAngle, handWaveAngle) => {
    ctx.save();
    ctx.translate(shoulderX, shoulderY);
    ctx.rotate(upperAngle);

    // Shoulder joint sphere + pauldron
    ctx.fillStyle = drawIndigoGradient(-18, -18, 36, 36);
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();

    drawRoundedRect(ctx, side * 4 - 16, -20, 32, 26, 12);
    ctx.fillStyle = drawArmorGradient(-16, -20, 32, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Upper arm strut
    drawRoundedRect(ctx, -10, 6, 20, 34, 8);
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();

    // Elbow pivot
    ctx.translate(0, 44);
    ctx.rotate(elbowAngle);

    ctx.fillStyle = '#0f0366';
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ff5821';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    ctx.stroke();

    // Sculpted forearm
    drawRoundedRect(ctx, -13, 6, 26, 42, 11);
    ctx.fillStyle = drawArmorGradient(-13, 6, 26, 42);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Coral telemetry wrist strip
    drawRoundedRect(ctx, -10, 37, 20, 4.5, 2.2);
    ctx.fillStyle = '#ff5821';
    ctx.fill();

    // Articulated hand
    ctx.translate(0, 54);
    ctx.rotate(handWaveAngle);

    drawRoundedRect(ctx, -11, -3, 22, 18, 6);
    ctx.fillStyle = '#1b0c82';
    ctx.fill();

    // Thumb & dual fingers
    drawRoundedRect(ctx, -side * 12 - 3, 2, 6, 12, 3);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();

    drawRoundedRect(ctx, -7, 12, 5.5, 13, 2.75);
    ctx.fill();
    drawRoundedRect(ctx, 1.5, 12, 5.5, 13, 2.75);
    ctx.fill();

    ctx.restore();
  };

  const renderRobot = (elapsed, dt) => {
    ctx.clearRect(0, 0, width, height);

    if (waveTimer > 0) {
      waveTimer = Math.max(0, waveTimer - dt);
    }
    const waveBlend = clamp(waveTimer / 0.35, 0, 1);

    if (!isDragging) {
      dragTilt = damp(dragTilt, 0, 4.5, dt);
    }
    currentDragTilt = damp(currentDragTilt, dragTilt, 9, dt);

    smoothLookX = damp(smoothLookX, prefersReducedMotion ? 0 : pointerNormX, 6, dt);
    smoothLookY = damp(smoothLookY, prefersReducedMotion ? 0 : pointerNormY, 6, dt);

    const scale = clamp(Math.min(width, height) / 390, 0.54, 1.18);
    const cx = width * 0.5;
    const cy = height * 0.5;

    const hoverY = prefersReducedMotion ? 0 : Math.sin(elapsed * 2.1) * 11;
    const bodyTilt =
      (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.025) + currentDragTilt * 0.35;

    ctx.save();
    ctx.translate(cx, cy + Math.round(10 * scale));
    ctx.scale(scale, scale);

    // 1. Anchored Hover Aura & Twin Rotating Orbital Rings (stays grounded in position)
    const auraRadius = 112 - hoverY * 0.4;
    const auraGrad = ctx.createRadialGradient(0, 148, 8, 0, 148, auraRadius);
    auraGrad.addColorStop(0, 'rgba(255, 88, 33, 0.42)');
    auraGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.22)');
    auraGrad.addColorStop(1, 'rgba(2, 0, 48, 0)');
    ctx.fillStyle = auraGrad;
    ctx.save();
    ctx.scale(1.3, 0.32);
    ctx.beginPath();
    ctx.arc(0, 148 / 0.32, auraRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Outer Indigo Halo Ring
    ctx.save();
    ctx.translate(0, 142);
    ctx.scale(1, 0.27);
    ctx.rotate(prefersReducedMotion ? 0 : elapsed * 0.55);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.48)';
    ctx.lineWidth = 4;
    ctx.setLineDash([42, 18]);
    ctx.beginPath();
    ctx.arc(0, 0, 108, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Inner Glowing Coral Halo Ring
    ctx.save();
    ctx.translate(0, 138);
    ctx.scale(1, 0.27);
    ctx.rotate(prefersReducedMotion ? 0 : -elapsed * 1.15);
    ctx.strokeStyle = 'rgba(255, 88, 33, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([56, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, 78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 2. Floating Robot Body (In-place vertical hover + subtle rotation)
    ctx.save();
    ctx.translate(0, hoverY);
    ctx.rotate(bodyTilt);

    // Thruster downward repulsor cone
    const thrustGrad = ctx.createLinearGradient(0, 94, 0, 136);
    thrustGrad.addColorStop(0, 'rgba(56, 189, 248, 0.72)');
    thrustGrad.addColorStop(0.55, 'rgba(255, 88, 33, 0.35)');
    thrustGrad.addColorStop(1, 'rgba(255, 88, 33, 0)');
    ctx.fillStyle = thrustGrad;
    ctx.beginPath();
    ctx.moveTo(-24, 96);
    ctx.lineTo(24, 96);
    ctx.lineTo(42, 136);
    ctx.lineTo(-42, 136);
    ctx.closePath();
    ctx.fill();

    // Lower Hover Pod / Pelvis
    ctx.beginPath();
    ctx.moveTo(-42, 52);
    ctx.lineTo(42, 52);
    ctx.quadraticCurveTo(44, 82, 26, 98);
    ctx.lineTo(-26, 98);
    ctx.quadraticCurveTo(-44, 82, -42, 52);
    ctx.closePath();
    ctx.fillStyle = drawIndigoGradient(-44, 52, 88, 46);
    ctx.fill();

    // Coral Thruster Rim
    drawRoundedRect(ctx, -28, 92, 56, 7, 3.5);
    ctx.fillStyle = '#ff5821';
    ctx.fill();

    // Twin Hip Stabilizer Pods
    [-1, 1].forEach((side) => {
      ctx.save();
      ctx.translate(side * 48, 66);
      ctx.rotate(side * -0.14);
      drawRoundedRect(ctx, -10, -18, 20, 36, 9);
      ctx.fillStyle = drawArmorGradient(-10, -18, 20, 36);
      ctx.fill();
      ctx.restore();
    });

    // Articulated Waist Collar
    drawRoundedRect(ctx, -28, 38, 56, 18, 8);
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();

    // Arms behind/flanking torso
    const leftSwing = prefersReducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.09;
    const rightIdle = prefersReducedMotion ? 0 : Math.sin(elapsed * 2.1 + Math.PI) * 0.09;

    const leftUpperAngle = 0.2 + leftSwing;
    const leftElbowAngle = -0.25 - leftSwing * 0.5;

    const rightUpperAngle = lerp(-0.2 + rightIdle, -2.18, waveBlend);
    const rightElbowAngle = lerp(0.25 - rightIdle * 0.5, -0.45, waveBlend);
    const rightHandWave = waveBlend > 0.05 ? Math.sin(elapsed * 11) * 0.34 * waveBlend : 0;

    drawArm(-1, -68, -22, leftUpperAngle, leftElbowAngle, 0);
    drawArm(1, 68, -22, rightUpperAngle, rightElbowAngle, rightHandWave);

    // Sculpted Upper Torso Shell
    const breathScale = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 2.1 + 0.6) * 0.015;
    ctx.save();
    ctx.scale(breathScale, 1);

    // Indigo inner torso chassis
    drawRoundedRect(ctx, -56, -42, 112, 86, 26);
    ctx.fillStyle = drawIndigoGradient(-56, -42, 112, 86);
    ctx.fill();

    // Pearlescent outer breastplate armor
    drawRoundedRect(ctx, -60, -38, 120, 74, 28);
    ctx.fillStyle = drawArmorGradient(-60, -38, 120, 74);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Chest Coral Reactor Core + DigiExcel Chevron Mark
    ctx.save();
    ctx.translate(smoothLookX * 2, 0);
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#030129';
    ctx.fill();
    ctx.strokeStyle = '#ff5821';
    ctx.lineWidth = 4.5;
    ctx.stroke();

    // Inner glow
    const coreGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
    coreGlow.addColorStop(0, 'rgba(255, 140, 97, 0.95)');
    coreGlow.addColorStop(0.6, 'rgba(255, 88, 33, 0.45)');
    coreGlow.addColorStop(1, 'rgba(255, 88, 33, 0)');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();

    // DigiExcel double chevron emblem
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-9, -7);
    ctx.lineTo(-1, 0);
    ctx.lineTo(-9, 7);
    ctx.moveTo(0, -7);
    ctx.lineTo(8, 0);
    ctx.lineTo(0, 7);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Neck collar
    drawRoundedRect(ctx, -20, -56, 40, 20, 6);
    ctx.fillStyle = '#0f0366';
    ctx.fill();

    // 3. Articulated Expressive Head
    const headShiftX = smoothLookX * 9;
    const headShiftY = smoothLookY * 4;
    const headTilt =
      smoothLookX * 0.08 +
      (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.035) +
      waveBlend * 0.09;

    ctx.save();
    ctx.translate(headShiftX, -98 + headShiftY);
    ctx.rotate(headTilt);

    // Twin Crown Antennas
    [-1, 1].forEach((side) => {
      ctx.save();
      ctx.translate(side * 34, -44);
      ctx.rotate(side * 0.16);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, -20);
      ctx.stroke();

      const tipGlow = ctx.createRadialGradient(0, -23, 1, 0, -23, 12);
      tipGlow.addColorStop(0, '#ff8c61');
      tipGlow.addColorStop(0.5, '#ff5821');
      tipGlow.addColorStop(1, 'rgba(255, 88, 33, 0)');
      ctx.fillStyle = tipGlow;
      ctx.beginPath();
      ctx.arc(0, -23, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ff8c61';
      ctx.beginPath();
      ctx.arc(0, -23, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Twin Side Ear Pods + Coral Rings
    [-1, 1].forEach((side) => {
      drawRoundedRect(ctx, side * 64 - 8, -18, 16, 36, 7);
      ctx.fillStyle = '#1b0c82';
      ctx.fill();

      ctx.strokeStyle = '#ff5821';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(side * 66, 0, 4, 13, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Rounded Pearlescent Helmet Shell
    drawRoundedRect(ctx, -64, -48, 128, 86, 32);
    ctx.fillStyle = drawArmorGradient(-64, -48, 128, 86);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Recessed Dark OLED Visor Frame
    const visorOffsetX = smoothLookX * 5;
    const visorOffsetY = smoothLookY * 3;
    drawRoundedRect(ctx, -50 + visorOffsetX * 0.4, -32 + visorOffsetY * 0.4, 100, 56, 20);
    ctx.fillStyle = '#04012e';
    ctx.fill();
    ctx.strokeStyle = '#1b0c82';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Expressive Blinking & Tracking Eyes inside Visor
    const blinkCycle = elapsed % 4.0;
    let blinkAmount = 0;
    if (!prefersReducedMotion && blinkCycle > 3.78) {
      blinkAmount = Math.sin(((blinkCycle - 3.78) / 0.22) * Math.PI);
    }
    const eyeScaleY = Math.max(0.08, 1 - blinkAmount * 0.92);

    [-21, 21].forEach((ex) => {
      ctx.save();
      ctx.translate(ex + visorOffsetX, -5 + visorOffsetY);
      ctx.scale(1, eyeScaleY);

      const eyeGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
      if (waveBlend > 0.2) {
        eyeGlow.addColorStop(0, 'rgba(255, 140, 97, 0.95)');
        eyeGlow.addColorStop(1, 'rgba(255, 88, 33, 0)');
      } else {
        eyeGlow.addColorStop(0, 'rgba(56, 189, 248, 0.72)');
        eyeGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }
      ctx.fillStyle = eyeGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      if (waveBlend > 0.25) {
        ctx.strokeStyle = '#ff8c61';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 4, 10, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      } else {
        const eg = ctx.createLinearGradient(0, -12, 0, 12);
        eg.addColorStop(0, '#e0f2fe');
        eg.addColorStop(0.55, '#38bdf8');
        eg.addColorStop(1, '#0284c7');
        drawRoundedRect(ctx, -8.5, -11.5, 17, 23, 8.5);
        ctx.fillStyle = eg;
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(-3, -5.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });

    // Subtle coral status mouth line
    drawRoundedRect(ctx, -12 + visorOffsetX * 0.5, 14 + visorOffsetY * 0.5, 24, 2.5, 1.25);
    ctx.fillStyle = 'rgba(255, 88, 33, 0.85)';
    ctx.fill();

    // Subtle glass sheen across top-left of visor
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.ellipse(-18, -22, 26, 7, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
    ctx.restore();
  };

  const handleResize = () => {
    setupSize();
    if (prefersReducedMotion) renderRobot(0, 0);
  };
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(parent);
  window.addEventListener('resize', handleResize, { passive: true });

  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let isPaused = false;
  let disposed = false;

  const animate = (now) => {
    if (disposed) return;
    if (!isPaused) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      renderRobot(elapsed, dt);
    } else {
      lastTime = now;
    }
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const onVisibility = () => {
    isPaused = document.hidden;
    lastTime = performance.now();
  };
  document.addEventListener('visibilitychange', onVisibility);

  if (prefersReducedMotion) {
    renderRobot(0, 0);
  } else {
    rafId = requestAnimationFrame(animate);
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    window.removeEventListener('resize', handleResize);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
