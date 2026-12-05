
(function () {
  'use strict';

  /* ============================================================
     CONFIG — every tuning number lives here.
     Change these first; the rest of the code reads from here.
     ============================================================ */
  var CONFIG = {
    TITLE: "Dhaw",

    // --- Swarm size ---
    START_PARTICLES: 80,
    MAX_PARTICLES: 140,

    // --- Gathering (hold still) ---
    GATHER_SPEED: 25,
    SPEED_REF_WIDTH: 400,
    GATHER_DELAY: 0.45,
    GATHER_FILL_TIME: 1.1,
    MIN_PULSE_ENERGY: 0.35,

    // --- Motion feel ---
    LEADER_SMOOTHING: 10,
    SPRING_MIN: 18,
    SPRING_MAX: 34,
    DAMP_MIN: 5,
    DAMP_MAX: 7,
    BASE_SPREAD: 0.06,
    GATHER_SPREAD: 0.05,
    SPEED_STRETCH: 0.9,
    IDLE_ORBIT_SPEED: 0.35,
    IDLE_DRIFT: 0.004,
    BREATHE_SPEED: 1.5,
    BREATHE_AMOUNT: 0.08,

    // --- Pulse ---
    PULSE_DURATION: 0.7,
    PULSE_MIN_RADIUS: 0.35,
    PULSE_RANGE: 0.55,
    PULSE_BURST: 1.1,
    PULSE_MAX: 4,

    // --- Light reveal ---
    LIGHT_RADIUS: 0.09,
    LIGHT_RADIUS_GATHER: 0.15,
    AMBIENT_BRIGHTNESS: 0.12,
    DARKNESS_HALF_RES: false,

    // --- Sky ---
    STAR_COUNT: 60,

    // --- Palms ---
    PALM_COUNT: 4,
    PALM_SWAY_SPEED: 0.6,
    PALM_SWAY_AMOUNT: 0.08,

    // --- Dust motes ---
    DUST_COUNT: 25,
    DUST_SPEED: 0.02,

    // --- Moths ---
    MOTH_COUNT: 15,
    MOTH_SPEED: 0.03,
    MOTH_WING_SPEED: 12,

    // --- Lamps ---
    LAMP_POSITIONS: [
      { x: 0.55, y: 0.62 },
      { x: 0.20, y: 0.42 },
      { x: 0.78, y: 0.24 }
    ],
    LAMP_HINT_RADIUS: 0.55,
    LAMP_WAKE_STRENGTH: 0.35,
    LAMP_LIGHT_RADIUS: 0.12,
    LAMP_WAKE_DURATION: 0.8,
    LAMP_PARTICLES_GAIN: 18,
    LAMP_GLIMMER_TIME: 90,

    // --- Wall Pictures ---
    PICTURE_DRAW_DURATION: 2.0,
    PICTURE_SCALE: 0.12,
    WELL_PICTURE_X: 0.20,
    PALM_PICTURE_X: 0.50,
    DOOR_PICTURE_X: 0.80,

    // --- Ending Sequence ---
    ENDING_CONNECT_DURATION: 2.0,
    ENDING_DOOR_DURATION: 3.0,
    ENDING_DAWN_DURATION: 6.0,
    ENDING_SWARM_RISE_DURATION: 4.0,
    ENDING_TOTAL_DURATION: 12.0,
    SONG_MAX_DURATION: 9.0,
    SONG_MIN_GAP: 1.2,
    SONG_MAX_PULSES: 6,

    // --- Dawn Pad ---
    DAWN_DRONE_FREQ: 87.31,
    DAWN_FADE_IN: 4.0,
    DAWN_FADE_OUT: 2.0,

    // --- Audio ---
    MASTER_GAIN: 0.7,
    DELAY_TIME: 0.28,
    DELAY_FEEDBACK: 0.3,
    DELAY_MIX: 0.15,
    // Note frequencies (Hz) — This note set is a placeholder. It should be reviewed by a Tunisian musician before release; a list of pitches alone is not Tunisian music.
    SCALE: {
      LAMP1: 349.23,  // F4
      LAMP2: 440.00,  // A4
      LAMP3: 523.25   // C5
    },
    LAMP_NOTE_DECAY: 1.2,
    LAMP_FILTER_START: 3000,
    LAMP_FILTER_END: 600,
    PULSE_DRUM_START: 140,
    PULSE_DRUM_END: 60,
    HUM_MAX_GAIN: 0.08,
    HUM_SMOOTH_TIME: 0.5,

    // --- Onboarding ---
    GHOST_DELAY: 4,
    HINT_DELAY: 5,
    HINT_DISTANCE: 0.25,
    DOUBLE_TAP_RADIUS: 0.12,
    DOUBLE_TAP_WINDOW: 0.35,

    // --- Recording ---
    RECORD_INTERVAL: 0.05,

    // --- Rendering ---
    TRAIL_FADE: 0.08,
    GLOW_SPRITE_SIZE: 64,
    PARTICLE_SIZE: 0.05,
    MAX_DT: 1 / 30,
    DPR_CAP: 2,

    // --- Palette ---
    NIGHT_TOP: "#0b1030",
    NIGHT_BOTTOM: "#1a2260",
    OCHRE: "#c98a3c",
    TERRACOTTA: "#b5532f",
    TURQUOISE: "#2fb8b0",
    WARM_WHITE: "#fff3d6",
    DAWN_PEACH: "#f3b27a"
  };

  /* ============================================================
     UTIL — small math helpers + safety guards
     ============================================================ */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
  function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  var TAU = Math.PI * 2;

  // Safety: ensure finite numbers, fallback to default
  function finite(v, fallback) {
    return (typeof v === 'number' && isFinite(v)) ? v : fallback;
  }

  // Safe division
  function safeDiv(a, b, fallback) {
    return (b !== 0 && isFinite(a) && isFinite(b)) ? a / b : fallback;
  }

  // Safe normalize vector
  function safeNorm(dx, dy, fallbackX, fallbackY) {
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d > 0.0001 && isFinite(d)) {
      return { x: dx / d, y: dy / d };
    }
    return { x: fallbackX || 0, y: fallbackY || 0 };
  }

  /* ============================================================
     ERROR HANDLING & DEBUG OVERLAY
     ============================================================ */
  var errorLog = [];
  var errorCounts = {};
  var lastErrorTime = 0;
  var softResetPending = false;
  var debugOverlayVisible = false;
  var debugTapCount = 0;
  var debugLastTap = 0;

  function recordError(err, context) {
    var msg = (err && err.message) ? err.message : String(err);
    var stack = (err && err.stack) ? err.stack.split('\n').slice(0, 3).join(' | ') : '';
    var now = performance.now();
    var entry = { time: now, msg: msg, ctx: context || '', stack: stack };
    errorLog.push(entry);
    if (errorLog.length > 20) errorLog.shift();

    // Track repeat errors
    var key = msg + '|' + (context || '');
    errorCounts[key] = (errorCounts[key] || 0) + 1;
    if (now - lastErrorTime < 2000) {
      if (errorCounts[key] >= 5) {
        softResetPending = true;
      }
    } else {
      errorCounts = {};
    }
    lastErrorTime = now;

    // Console for remote debugging
    console.error('[Dhaw Error]', context, msg, stack);
  }

  window.addEventListener('error', function(e) {
    recordError(e.error || e, 'window.onerror');
  });
  window.addEventListener('unhandledrejection', function(e) {
    recordError(e.reason, 'unhandledrejection');
  });

  function toggleDebugOverlay() {
    debugOverlayVisible = !debugOverlayVisible;
    document.getElementById('debugOverlay').style.display = debugOverlayVisible ? 'block' : 'none';
    updateDebugOverlay();
  }

  function updateDebugOverlay() {
    var el = document.getElementById('debugOverlay');
    if (!debugOverlayVisible) return;
    var fps = (1000 / (loopAvgDt || 16.67)).toFixed(1);
    var lines = ['FPS: ' + fps, 'Errors: ' + errorLog.length, 'Phase: ' + recording.phase, 'Particles: ' + swarm.active, '---'];
    for (var i = errorLog.length - 1; i >= 0; i--) {
      var e = errorLog[i];
      var t = ((e.time - performance.now()) / 1000).toFixed(1);
      lines.push(t + 's ' + e.ctx + ': ' + e.msg);
    }
    el.textContent = lines.join('\n');
  }

  var loopAvgDt = 16.67;
  var loopDtSamples = [];

  /* ============================================================
     CANVAS SETUP
     ============================================================ */
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var trailCanvas = document.createElement('canvas');
  var trailCtx = trailCanvas.getContext('2d');
  var bgCanvas = document.createElement('canvas');
  var bgCtx = bgCanvas.getContext('2d');
  var darknessCanvas = document.createElement('canvas');
  var darknessCtx = darknessCanvas.getContext('2d');

  var W = 0, H = 0, DPR = 1;

  function resize() {
    var oldW = W, oldH = H;
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, CONFIG.DPR_CAP);

    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    trailCanvas.width = canvas.width;
    trailCanvas.height = canvas.height;
    trailCtx.setTransform(DPR, 0, 0, DPR, 0, 0);

    bgCanvas.width = canvas.width;
    bgCanvas.height = canvas.height;
    bgCtx.setTransform(DPR, 0, 0, DPR, 0, 0);

    darknessCanvas.width = canvas.width;
    darknessCanvas.height = canvas.height;
    darknessCtx.setTransform(DPR, 0, 0, DPR, 0, 0);

    try { buildBackground(); } catch (e) { recordError(e, 'buildBackground'); }
    try { buildDarknessSprites(); } catch (e) { recordError(e, 'buildDarknessSprites'); }
    try { world.onResize(); } catch (e) { recordError(e, 'world.onResize'); }
    try { lamps.onResize(); } catch (e) { recordError(e, 'lamps.onResize'); }
    try { wallPictures.onResize(); } catch (e) { recordError(e, 'wallPictures.onResize'); }

    if (swarm.ready && oldW > 0 && oldH > 0) {
      try { swarm.onResize(W / oldW, H / oldH); } catch (e) { recordError(e, 'swarm.onResize'); }
    }
  }

  /* ============================================================
     BACKGROUND
     ============================================================ */
  var stars = [];
  var palms = [];
  var dawnProgress = 0;

  function buildBackground() {
    drawSky(bgCtx, 0);
    stars = [];
    for (var i = 0; i < CONFIG.STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H * 0.5,
        size: rand(0.5, 1.5),
        phase: Math.random() * TAU,
        speed: rand(0.5, 2.0),
        baseAlpha: rand(0.3, 0.8)
      });
    }
    drawStars(bgCtx, 0);
    drawWall(bgCtx);
    drawFloor(bgCtx);
    palms = [];
    for (var p = 0; p < CONFIG.PALM_COUNT; p++) {
      var side = p % 2 === 0 ? -1 : 1;
      var x = side === -1 ? rand(0.05, 0.15) * W : rand(0.85, 0.95) * W;
      var y = rand(0.45, 0.75) * H;
      var height = rand(0.25, 0.35) * H;
      var trunkWidth = rand(0.015, 0.025) * W;
      var frondCount = Math.floor(rand(6, 9));
      var baseSway = rand(-0.1, 0.1);
      palms.push({
        x: x, y: y, height: height, trunkWidth: trunkWidth,
        frondCount: frondCount, baseSway: baseSway,
        swayPhase: rand(0, TAU), swaySpeed: rand(0.8, 1.2) * CONFIG.PALM_SWAY_SPEED,
        pulseImpulse: 0
      });
    }
    drawPalms(bgCtx, 0);
    world.dust = [];
    for (var d = 0; d < CONFIG.DUST_COUNT; d++) {
      world.dust.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: rand(-1, 1) * CONFIG.DUST_SPEED * W,
        vy: rand(-1, 1) * CONFIG.DUST_SPEED * W,
        size: rand(0.5, 1.5), alpha: rand(0.1, 0.4)
      });
    }
  }

  function drawSky(context, time) {
    var g = context.createLinearGradient(0, 0, 0, H);
    var t = clamp(dawnProgress, 0, 1);
    if (t <= 0) {
      g.addColorStop(0, CONFIG.NIGHT_TOP);
      g.addColorStop(1, CONFIG.NIGHT_BOTTOM);
    } else if (t >= 1) {
      g.addColorStop(0, '#2a3a6a');
      g.addColorStop(0.5, '#4a5a8a');
      g.addColorStop(1, CONFIG.DAWN_PEACH);
    } else {
      var tt = easeInOutQuad(t);
      var r1 = parseInt(CONFIG.NIGHT_TOP.slice(1,3), 16);
      var g1 = parseInt(CONFIG.NIGHT_TOP.slice(3,5), 16);
      var b1 = parseInt(CONFIG.NIGHT_TOP.slice(5,7), 16);
      var r2 = parseInt(CONFIG.NIGHT_BOTTOM.slice(1,3), 16);
      var g2 = parseInt(CONFIG.NIGHT_BOTTOM.slice(3,5), 16);
      var b2 = parseInt(CONFIG.NIGHT_BOTTOM.slice(5,7), 16);
      var dr1 = 42, dg1 = 58, db1 = 106;
      var dr2 = 74, dg2 = 90, db2 = 138;
      var dr3 = parseInt(CONFIG.DAWN_PEACH.slice(1,3), 16);
      var dg3 = parseInt(CONFIG.DAWN_PEACH.slice(3,5), 16);
      var db3 = parseInt(CONFIG.DAWN_PEACH.slice(5,7), 16);
      if (tt < 0.5) {
        var u = tt * 2;
        r1 = lerp(r1, dr1, u); g1 = lerp(g1, dg1, u); b1 = lerp(b1, db1, u);
        r2 = lerp(r2, dr2, u); g2 = lerp(g2, dg2, u); b2 = lerp(b2, db2, u);
      } else {
        var u = (tt - 0.5) * 2;
        r1 = lerp(dr1, dr3, u); g1 = lerp(dg1, dg3, u); b1 = lerp(db1, db3, u);
        r2 = lerp(dr2, dr3, u); g2 = lerp(dg2, dg3, u); b2 = lerp(db2, db3, u);
      }
      g.addColorStop(0, 'rgb(' + Math.round(r1) + ',' + Math.round(g1) + ',' + Math.round(b1) + ')');
      g.addColorStop(1, 'rgb(' + Math.round(r2) + ',' + Math.round(g2) + ',' + Math.round(b2) + ')');
    }
    context.fillStyle = g;
    context.fillRect(0, 0, W, H);
  }

  function drawStars(context, time) {
    context.fillStyle = CONFIG.WARM_WHITE;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var twinkle = 0.5 + 0.5 * Math.sin(finite(time, 0) * s.speed + s.phase);
      var pulseBoost = 0;
      for (var r = 0; r < world.pulseReactions.length; r++) {
        var pr = world.pulseReactions[r];
        var dx = s.x - pr.x, dy = s.y - pr.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < W * 0.3) {
          pulseBoost = Math.max(pulseBoost, (1 - dist / (W * 0.3)) * pr.strength * 0.8);
        }
      }
      var dawnFade = 1 - clamp(dawnProgress, 0, 1);
      context.globalAlpha = s.baseAlpha * twinkle * (1 + pulseBoost) * Math.max(0, dawnFade);
      context.beginPath();
      context.arc(s.x, s.y, s.size, 0, TAU);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function drawWall(context) {
    var wallTop = H * 0.05;
    var wallBottom = H * 0.30;
    var wallHeight = wallBottom - wallTop;
    var dawnT = clamp(dawnProgress, 0, 1);
    var baseR = parseInt(CONFIG.TERRACOTTA.slice(1,3), 16);
    var baseG = parseInt(CONFIG.TERRACOTTA.slice(3,5), 16);
    var baseB = parseInt(CONFIG.TERRACOTTA.slice(5,7), 16);
    var warmR = parseInt(CONFIG.OCHRE.slice(1,3), 16);
    var warmG = parseInt(CONFIG.OCHRE.slice(3,5), 16);
    var warmB = parseInt(CONFIG.OCHRE.slice(5,7), 16);
    var r = lerp(baseR, warmR, dawnT * 0.5);
    var g = lerp(baseG, warmG, dawnT * 0.5);
    var b = lerp(baseB, warmB, dawnT * 0.5);
    context.fillStyle = 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
    context.fillRect(0, wallTop, W, wallHeight);

    var cellW = W / 12;
    var cellH = wallHeight / 5;
    context.strokeStyle = CONFIG.OCHRE;
    context.lineWidth = Math.max(1, W * 0.002);
    context.lineCap = 'round';

    for (var row = 0; row < 5; row++) {
      for (var col = 0; col < 12; col++) {
        var cx = (col + 0.5) * cellW;
        var cy = wallTop + (row + 0.5) * cellH;
        var size = Math.min(cellW, cellH) * 0.35;
        if ((row + col) % 2 === 0) {
          context.beginPath();
          context.moveTo(cx, cy - size);
          context.lineTo(cx + size, cy);
          context.lineTo(cx, cy + size);
          context.lineTo(cx - size, cy);
          context.closePath();
          context.stroke();
        }
      }
    }

    context.strokeStyle = CONFIG.OCHRE;
    context.lineWidth = Math.max(1, W * 0.0015);
    for (var band = 1; band < 5; band++) {
      var y = wallTop + band * cellH;
      context.beginPath();
      for (var x = 0; x <= W; x += cellW / 2) {
        var offset = (Math.floor(x / (cellW / 2)) % 2 === 0) ? cellH * 0.1 : -cellH * 0.1;
        if (x === 0) context.moveTo(x, y + offset);
        else context.lineTo(x, y + offset);
      }
      context.stroke();
    }
  }

  function drawFloor(context) {
    var dawnT = clamp(dawnProgress, 0, 1);
    var floorR = lerp(42, 80, dawnT * 0.3);
    var floorG = lerp(21, 50, dawnT * 0.3);
    var floorB = lerp(16, 30, dawnT * 0.3);
    context.fillStyle = 'rgb(' + Math.round(floorR) + ',' + Math.round(floorG) + ',' + Math.round(floorB) + ')';
    context.fillRect(0, H * 0.30, W, H * 0.70);
    var wallR = lerp(26, 50, dawnT * 0.3);
    var wallG = lerp(15, 35, dawnT * 0.3);
    var wallB = lerp(10, 25, dawnT * 0.3);
    context.fillStyle = 'rgb(' + Math.round(wallR) + ',' + Math.round(wallG) + ',' + Math.round(wallB) + ')';
    context.fillRect(0, H * 0.92, W, H * 0.08);

    var channelY = H * 0.55;
    var channelH = Math.max(2, H * 0.008);
    var grad = context.createLinearGradient(0, channelY, 0, channelY + channelH);
    var turqR = 47, turqG = 184, turqB = 176;
    grad.addColorStop(0, 'rgba(' + turqR + ',' + turqG + ',' + turqB + ',0.15)');
    grad.addColorStop(0.5, 'rgba(' + turqR + ',' + turqG + ',' + turqB + ',0.35)');
    grad.addColorStop(1, 'rgba(' + turqR + ',' + turqG + ',' + turqB + ',0.15)');
    context.fillStyle = grad;
    context.fillRect(W * 0.1, channelY, W * 0.8, channelH);
    context.strokeStyle = 'rgba(' + turqR + ',' + turqG + ',' + turqB + ',0.08)';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(W * 0.1, channelY);
    context.lineTo(W * 0.9, channelY);
    context.stroke();
  }

  function drawPalms(context, time) {
    var dawnT = clamp(dawnProgress, 0, 1);
    for (var i = 0; i < palms.length; i++) {
      var p = palms[i];
      var pulseSway = (p.pulseImpulse || 0) * Math.sin(finite(time, 0) * 8) * 0.5;
      var sway = Math.sin(finite(time, 0) * p.swaySpeed + p.swayPhase) * CONFIG.PALM_SWAY_AMOUNT + p.baseSway + pulseSway;

      if (p.pulseImpulse > 0) {
        p.pulseImpulse *= Math.pow(0.9, 1/60);
        if (p.pulseImpulse < 0.001) p.pulseImpulse = 0;
      }

      var trunkR = lerp(26, 60, dawnT * 0.4);
      var trunkG = lerp(15, 40, dawnT * 0.4);
      var trunkB = lerp(10, 25, dawnT * 0.4);
      context.strokeStyle = 'rgb(' + Math.round(trunkR) + ',' + Math.round(trunkG) + ',' + Math.round(trunkB) + ')';
      context.lineWidth = p.trunkWidth;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(p.x, p.y);
      var trunkEndX = p.x + Math.sin(sway) * p.height * 0.15;
      var trunkEndY = p.y - p.height * 0.7;
      context.quadraticCurveTo(
        p.x + Math.sin(sway) * p.height * 0.2,
        p.y - p.height * 0.35,
        trunkEndX, trunkEndY
      );
      context.stroke();

      var frondR = lerp(26, 55, dawnT * 0.4);
      var frondG = lerp(15, 38, dawnT * 0.4);
      var frondB = lerp(10, 22, dawnT * 0.4);
      context.fillStyle = 'rgb(' + Math.round(frondR) + ',' + Math.round(frondG) + ',' + Math.round(frondB) + ')';
      for (var f = 0; f < p.frondCount; f++) {
        var frondAngle = (f / p.frondCount) * TAU * 0.5 - TAU * 0.25 + sway * 0.5;
        var frondLen = p.height * rand(0.3, 0.5);
        var frondWidth = p.trunkWidth * rand(3, 5);
        context.save();
        context.translate(trunkEndX, trunkEndY);
        context.rotate(frondAngle);
        context.beginPath();
        context.moveTo(0, 0);
        context.quadraticCurveTo(frondLen * 0.5, -frondWidth * 0.5, frondLen, 0);
        context.quadraticCurveTo(frondLen * 0.5, frondWidth * 0.5, 0, 0);
        context.fill();
        context.restore();
      }
    }
  }

  /* ============================================================
     DARKNESS LAYER & LIGHT SPRITES
     ============================================================ */
  var lightSprite = null;
  var lightSpriteGather = null;

  function buildDarknessSprites() {
    var size = Math.ceil(CONFIG.LIGHT_RADIUS * W * 2 * DPR);
    lightSprite = document.createElement('canvas');
    lightSprite.width = lightSprite.height = size;
    var lctx = lightSprite.getContext('2d');
    var grad = lctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.4, 'rgba(0,0,0,0.3)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = grad;
    lctx.fillRect(0, 0, size, size);

    var sizeG = Math.ceil(CONFIG.LIGHT_RADIUS_GATHER * W * 2 * DPR);
    lightSpriteGather = document.createElement('canvas');
    lightSpriteGather.width = lightSpriteGather.height = sizeG;
    var lctx2 = lightSpriteGather.getContext('2d');
    var grad2 = lctx2.createRadialGradient(sizeG/2, sizeG/2, 0, sizeG/2, sizeG/2, sizeG/2);
    grad2.addColorStop(0, 'rgba(0,0,0,1)');
    grad2.addColorStop(0.4, 'rgba(0,0,0,0.2)');
    grad2.addColorStop(1, 'rgba(0,0,0,0)');
    lctx2.fillStyle = grad2;
    lctx2.fillRect(0, 0, sizeG, sizeG);
  }

  function updateDarknessLayer(dt) {
    try {
      darknessCtx.globalCompositeOperation = 'source-over';
      darknessCtx.fillStyle = 'rgba(0,0,0,' + (1 - CONFIG.AMBIENT_BRIGHTNESS) + ')';
      darknessCtx.fillRect(0, 0, W, H);

      darknessCtx.globalCompositeOperation = 'destination-out';
      var baseSize = CONFIG.PARTICLE_SIZE * W;
      var lightRad = (swarm.state === GATHER) ? CONFIG.LIGHT_RADIUS_GATHER * W : CONFIG.LIGHT_RADIUS * W;
      var sprite = (swarm.state === GATHER) ? lightSpriteGather : lightSprite;
      var spriteSize = (swarm.state === GATHER) ? CONFIG.LIGHT_RADIUS_GATHER * W * 2 : CONFIG.LIGHT_RADIUS * W * 2;

      for (var i = 0; i < swarm.active; i++) {
        var x = swarm.px[i];
        var y = swarm.py[i];
        var s = baseSize * swarm.size[i];
        var scale = safeDiv(s, CONFIG.PARTICLE_SIZE * W, 1) * 1.5;
        var drawSize = spriteSize * scale;
        darknessCtx.drawImage(sprite, x - drawSize/2, y - drawSize/2, drawSize, drawSize);
      }
      world.punchLampLights(darknessCtx);
    } catch (e) { recordError(e, 'updateDarknessLayer'); }
  }

  /* ============================================================
     GLOW SPRITES
     ============================================================ */
  function makeGlowSprite(r, g, b) {
    var s = CONFIG.GLOW_SPRITE_SIZE;
    var c = document.createElement('canvas');
    c.width = c.height = s;
    var g2 = c.getContext('2d');
    var grad = g2.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    grad.addColorStop(0.0, 'rgba(' + r + ',' + g + ',' + b + ',1)');
    grad.addColorStop(0.2, 'rgba(' + r + ',' + g + ',' + b + ',0.6)');
    grad.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',0.18)');
    grad.addColorStop(1.0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    g2.fillStyle = grad;
    g2.fillRect(0, 0, s, s);
    return c;
  }

  var glowTurquoise = makeGlowSprite(47, 184, 176);
  var glowWarm = makeGlowSprite(255, 243, 214);

  /* ============================================================
     AUDIO ENGINE — with voice limiting & cleanup
     ============================================================ */
  var audio = {
    ctx: null, masterGain: null, delay: null, delayGain: null,
    humOsc: null, humGain: null, humTargetLamp: -1, initialized: false,
    dawnOsc: null, dawnGain: null, dawnNoise: null, dawnNoiseGain: null,
    activeVoices: 0, maxVoices: 8, lastPulseSound: 0,

    init: function() {
      if (this.initialized) return;
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = CONFIG.MASTER_GAIN;
        this.masterGain.connect(this.ctx.destination);

        this.delay = this.ctx.createDelay();
        this.delay.delayTime.value = CONFIG.DELAY_TIME;
        this.delayGain = this.ctx.createGain();
        this.delayGain.gain.value = CONFIG.DELAY_FEEDBACK;
        this.delay.connect(this.delayGain);
        this.delayGain.connect(this.delay);
        this.delayGain.connect(this.masterGain);

        this.humOsc = this.ctx.createOscillator();
        this.humOsc.type = 'sine';
        this.humGain = this.ctx.createGain();
        this.humGain.gain.value = 0;
        this.humOsc.connect(this.humGain);
        this.humGain.connect(this.masterGain);
        this.humOsc.start();

        this.dawnOsc = this.ctx.createOscillator();
        this.dawnOsc.type = 'sine';
        this.dawnOsc.frequency.value = CONFIG.DAWN_DRONE_FREQ;
        this.dawnGain = this.ctx.createGain();
        this.dawnGain.gain.value = 0;
        this.dawnOsc.connect(this.dawnGain);
        this.dawnGain.connect(this.masterGain);
        this.dawnOsc.start();

        var noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
        var noiseData = noiseBuffer.getChannelData(0);
        for (var n = 0; n < noiseData.length; n++) noiseData[n] = (Math.random() * 2 - 1) * 0.1;
        this.dawnNoise = this.ctx.createBufferSource();
        this.dawnNoise.buffer = noiseBuffer;
        this.dawnNoise.loop = true;
        var dawnNoiseFilter = this.ctx.createBiquadFilter();
        dawnNoiseFilter.type = 'bandpass'; dawnNoiseFilter.frequency.value = 120; dawnNoiseFilter.Q.value = 0.5;
        this.dawnNoiseGain = this.ctx.createGain();
        this.dawnNoiseGain.gain.value = 0;
        this.dawnNoise.connect(dawnNoiseFilter);
        dawnNoiseFilter.connect(this.dawnNoiseGain);
        this.dawnNoiseGain.connect(this.masterGain);
        this.dawnNoise.start();

        this.initialized = true;
      } catch (e) { recordError(e, 'audio.init'); this.initialized = false; }
    },

    resume: function() {
      if (this.ctx && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
    },

    // Voice management
    canPlayVoice: function() {
      var now = performance.now();
      if (this.activeVoices >= this.maxVoices) return false;
      if (now - this.lastPulseSound < 80) return false; // rate limit pulse sounds
      return true;
    },

    voiceStart: function() { this.activeVoices++; },
    voiceEnd: function() { this.activeVoices = Math.max(0, this.activeVoices - 1); },

    playLampNote: function(lampIndex) {
      if (!this.initialized || !this.canPlayVoice()) return;
      this.voiceStart();
      try {
        var freq = [CONFIG.SCALE.LAMP1, CONFIG.SCALE.LAMP2, CONFIG.SCALE.LAMP3][lampIndex];
        var now = this.ctx.currentTime;

        var osc1 = this.ctx.createOscillator(); osc1.type = 'triangle'; osc1.frequency.value = freq;
        var osc2 = this.ctx.createOscillator(); osc2.type = 'sawtooth'; osc2.frequency.value = freq * 1.003;

        var filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(CONFIG.LAMP_FILTER_START, now);
        filter.frequency.exponentialRampToValueAtTime(CONFIG.LAMP_FILTER_END, now + CONFIG.LAMP_NOTE_DECAY);
        filter.Q.value = 2;

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.4, now + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, now + CONFIG.LAMP_NOTE_DECAY);

        var noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.02, this.ctx.sampleRate);
        var noiseData = noiseBuffer.getChannelData(0);
        for (var n = 0; n < noiseData.length; n++) noiseData[n] = Math.random() * 2 - 1;
        var noise = this.ctx.createBufferSource(); noise.buffer = noiseBuffer;
        var noiseFilter = this.ctx.createBiquadFilter(); noiseFilter.type = 'highpass'; noiseFilter.frequency.value = 2000;
        var noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.05, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        noise.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(this.masterGain);
        noise.start(now);

        osc1.connect(filter); osc2.connect(filter); filter.connect(gain); gain.connect(this.masterGain); gain.connect(this.delay);
        osc1.start(now); osc2.start(now);
        var stopTime = now + CONFIG.LAMP_NOTE_DECAY + 0.1;
        osc1.stop(stopTime); osc2.stop(stopTime);
        noise.stop(stopTime);

        // Cleanup
        setTimeout(this.voiceEnd.bind(this), (CONFIG.LAMP_NOTE_DECAY + 0.2) * 1000);
      } catch (e) { recordError(e, 'playLampNote'); this.voiceEnd(); }
    },

    playPulseSound: function(strength) {
      if (!this.initialized || !this.canPlayVoice()) return;
      this.voiceStart(); this.lastPulseSound = performance.now();
      try {
        var now = this.ctx.currentTime;
        var osc = this.ctx.createOscillator(); osc.type = 'sine';
        osc.frequency.setValueAtTime(CONFIG.PULSE_DRUM_START, now);
        osc.frequency.exponentialRampToValueAtTime(CONFIG.PULSE_DRUM_END, now + 0.15);

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.3 * strength, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        var noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate);
        var noiseData = noiseBuffer.getChannelData(0);
        for (var n = 0; n < noiseData.length; n++) noiseData[n] = (Math.random() * 2 - 1) * Math.exp(-n / (noiseData.length * 0.3));
        var noise = this.ctx.createBufferSource(); noise.buffer = noiseBuffer;
        var noiseFilter = this.ctx.createBiquadFilter(); noiseFilter.type = 'bandpass'; noiseFilter.frequency.value = 200; noiseFilter.Q.value = 1;
        var noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.1 * strength, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        noise.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(this.masterGain);
        noise.start(now);

        osc.connect(gain); gain.connect(this.masterGain); gain.connect(this.delay);
        osc.start(now); osc.stop(now + 0.3); noise.stop(now + 0.3);
        setTimeout(this.voiceEnd.bind(this), 400);
      } catch (e) { recordError(e, 'playPulseSound'); this.voiceEnd(); }
    },

    updateHum: function(nearestLampIndex, distance, maxDist) {
      if (!this.initialized) return;
      try {
        var now = this.ctx.currentTime;
        var targetFreq = [CONFIG.SCALE.LAMP1, CONFIG.SCALE.LAMP2, CONFIG.SCALE.LAMP3][nearestLampIndex] * 0.5;
        this.humOsc.frequency.setTargetAtTime(finite(targetFreq, 200), now, CONFIG.HUM_SMOOTH_TIME);
        var gain = 0;
        if (distance < maxDist) gain = CONFIG.HUM_MAX_GAIN * (1 - distance / maxDist);
        this.humGain.gain.setTargetAtTime(finite(gain, 0), now, CONFIG.HUM_SMOOTH_TIME);
        this.humTargetLamp = nearestLampIndex;
      } catch (e) {}
    },

    stopHum: function() {
      if (!this.initialized) return;
      try { this.humGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5); } catch (e) {}
    },

    startDawnPad: function() {
      if (!this.initialized) return;
      try {
        var now = this.ctx.currentTime;
        this.dawnGain.gain.setTargetAtTime(0.15, now, CONFIG.DAWN_FADE_IN);
        this.dawnNoiseGain.gain.setTargetAtTime(0.02, now, CONFIG.DAWN_FADE_IN);
      } catch (e) {}
    },

    stopDawnPad: function() {
      if (!this.initialized) return;
      try {
        var now = this.ctx.currentTime;
        this.dawnGain.gain.setTargetAtTime(0, now, CONFIG.DAWN_FADE_OUT);
        this.dawnNoiseGain.gain.setTargetAtTime(0, now, CONFIG.DAWN_FADE_OUT);
      } catch (e) {}
    },

    playSongNote: function(freq, delay, lampIndex) {
      if (!this.initialized || !this.canPlayVoice()) return;
      this.voiceStart();
      try {
        var now = this.ctx.currentTime + delay;
        var osc1 = this.ctx.createOscillator(); osc1.type = 'triangle'; osc1.frequency.value = finite(freq, 349);
        var osc2 = this.ctx.createOscillator(); osc2.type = 'sawtooth'; osc2.frequency.value = finite(freq * 1.003, 350);

        var filter = this.ctx.createBiquadFilter(); filter.type = 'lowpass';
        filter.frequency.setValueAtTime(CONFIG.LAMP_FILTER_START, now);
        filter.frequency.exponentialRampToValueAtTime(CONFIG.LAMP_FILTER_END, now + CONFIG.LAMP_NOTE_DECAY);
        filter.Q.value = 2;

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, now + CONFIG.LAMP_NOTE_DECAY);

        var noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.02, this.ctx.sampleRate);
        var noiseData = noiseBuffer.getChannelData(0);
        for (var n = 0; n < noiseData.length; n++) noiseData[n] = Math.random() * 2 - 1;
        var noise = this.ctx.createBufferSource(); noise.buffer = noiseBuffer;
        var noiseFilter = this.ctx.createBiquadFilter(); noiseFilter.type = 'highpass'; noiseFilter.frequency.value = 2000;
        var noiseGain = this.ctx.createGain(); noiseGain.gain.setValueAtTime(0.03, now); noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        noise.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(this.masterGain); noise.start(now);

        osc1.connect(filter); osc2.connect(filter); filter.connect(gain); gain.connect(this.masterGain); gain.connect(this.delay);
        osc1.start(now); osc2.start(now);
        var stopTime = now + CONFIG.LAMP_NOTE_DECAY + 0.1;
        osc1.stop(stopTime); osc2.stop(stopTime); noise.stop(stopTime);
        setTimeout(this.voiceEnd.bind(this), (CONFIG.LAMP_NOTE_DECAY + 0.2) * 1000);

        if (lampIndex >= 0 && lampIndex < 3) {
          lamps.list[lampIndex].songGlow = 1;
          wallPictures.pictures[lampIndex].songGlow = 1;
        }
      } catch (e) { recordError(e, 'playSongNote'); this.voiceEnd(); }
    },

    playSongPulse: function(strength, delay) {
      if (!this.initialized || !this.canPlayVoice()) return;
      this.voiceStart();
      try {
        var now = this.ctx.currentTime + delay;
        var osc = this.ctx.createOscillator(); osc.type = 'sine';
        osc.frequency.setValueAtTime(CONFIG.PULSE_DRUM_START, now);
        osc.frequency.exponentialRampToValueAtTime(CONFIG.PULSE_DRUM_END, now + 0.15);
        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.08 * strength, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        var noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate);
        var noiseData = noiseBuffer.getChannelData(0);
        for (var n = 0; n < noiseData.length; n++) noiseData[n] = (Math.random() * 2 - 1) * Math.exp(-n / (noiseData.length * 0.3));
        var noise = this.ctx.createBufferSource(); noise.buffer = noiseBuffer;
        var noiseFilter = this.ctx.createBiquadFilter(); noiseFilter.type = 'bandpass'; noiseFilter.frequency.value = 200; noiseFilter.Q.value = 1;
        var noiseGain = this.ctx.createGain(); noiseGain.gain.setValueAtTime(0.03 * strength, now); noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        noise.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(this.masterGain); noise.start(now);

        osc.connect(gain); gain.connect(this.masterGain); gain.connect(this.delay);
        osc.start(now); osc.stop(now + 0.3); noise.stop(now + 0.3);
        setTimeout(this.voiceEnd.bind(this), 400);
      } catch (e) { recordError(e, 'playSongPulse'); this.voiceEnd(); }
    }
  };

  /* ============================================================
     WORLD
     ============================================================ */
  var world = {
    time: 0, dust: [], pulseReactions: [], lampLights: [],

    onResize: function() {
      try { buildBackground(); } catch (e) { recordError(e, 'world.onResize.buildBackground'); }
      try { buildDarknessSprites(); } catch (e) { recordError(e, 'world.onResize.buildDarknessSprites'); }
    },

    punchLampLights: function(dctx) {
      for (var i = 0; i < this.lampLights.length; i++) {
        var l = this.lampLights[i];
        var size = l.radius * 2;
        dctx.drawImage(lightSpriteGather, l.x - l.radius, l.y - l.radius, size, size);
      }
    },

    addPulseReaction: function(x, y, strength) {
      this.pulseReactions.push({ x: x, y: y, strength: strength, age: 0, duration: 1.5 });
      if (this.pulseReactions.length > 8) this.pulseReactions.shift();
      for (var p = 0; p < palms.length; p++) {
        var dx = palms[p].x - x, dy = palms[p].y - y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < W * 0.6) palms[p].pulseImpulse += strength * (1 - dist / (W * 0.6)) * 0.5;
      }
    },

    update: function(dt) {
      try {
        this.time += dt;
        for (var i = 0; i < this.dust.length; i++) {
          var d = this.dust[i];
          d.x += d.vx * dt; d.y += d.vy * dt;
          if (d.x < 0) d.x += W; if (d.x > W) d.x -= W;
          if (d.y < 0) d.y += H; if (d.y > H) d.y -= H;
        }
        for (var r = this.pulseReactions.length - 1; r >= 0; r--) {
          var pr = this.pulseReactions[r];
          pr.age += dt;
          if (pr.age >= pr.duration) this.pulseReactions.splice(r, 1);
        }
        for (var d = 0; d < this.dust.length; d++) {
          var dust = this.dust[d];
          for (var r = 0; r < this.pulseReactions.length; r++) {
            var pr = this.pulseReactions[r];
            var dx = dust.x - pr.x, dy = dust.y - pr.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < W * 0.4 && dist > 0.001) {
              var force = (1 - dist / (W * 0.4)) * pr.strength * 0.8 * W;
              dust.vx += (dx / dist) * force * dt;
              dust.vy += (dy / dist) * force * dt;
            }
          }
          dust.vx *= Math.pow(0.98, dt * 60); dust.vy *= Math.pow(0.98, dt * 60);
        }
      } catch (e) { recordError(e, 'world.update'); }
    },

    drawPulseReactions: function(context) {
      try {
        for (var i = 0; i < this.pulseReactions.length; i++) {
          var pr = this.pulseReactions[i];
          var t = clamp(pr.age / pr.duration, 0, 1);
          var easeT = easeOutCubic(t);
          var maxR = W * (CONFIG.PULSE_MIN_RADIUS + CONFIG.PULSE_RANGE * pr.strength);
          var r = maxR * easeT;
          var alpha = (1 - t) * 0.3 * pr.strength;
          context.globalAlpha = alpha;
          context.strokeStyle = CONFIG.OCHRE;
          context.lineWidth = 3 * (1 - t);
          context.beginPath(); context.arc(pr.x, pr.y, r, 0, TAU); context.stroke();
        }
        context.globalAlpha = 1;
      } catch (e) { recordError(e, 'world.drawPulseReactions'); }
    }
  };

  /* ============================================================
     WALL PICTURES — fixed drawDoor scope bug
     ============================================================ */
  var wallPictures = {
    pictures: [], connectingLines: [], connectingProgress: 0,
    doorOpenProgress: 0, dawnStartTime: 0,

    init: function() {
      this.pictures = [
        { type: 'well', x: CONFIG.WELL_PICTURE_X * W, drawProgress: 0, songGlow: 0 },
        { type: 'palm', x: CONFIG.PALM_PICTURE_X * W, drawProgress: 0, songGlow: 0 },
        { type: 'door', x: CONFIG.DOOR_PICTURE_X * W, drawProgress: 0, songGlow: 0 }
      ];
      this.connectingLines = [ { from: 0, to: 1, progress: 0 }, { from: 1, to: 2, progress: 0 } ];
      this.connectingProgress = 0; this.doorOpenProgress = 0; this.dawnStartTime = 0;
    },

    onResize: function() {
      for (var i = 0; i < this.pictures.length; i++) {
        var p = this.pictures[i];
        if (p.type === 'well') p.x = CONFIG.WELL_PICTURE_X * W;
        else if (p.type === 'palm') p.x = CONFIG.PALM_PICTURE_X * W;
        else if (p.type === 'door') p.x = CONFIG.DOOR_PICTURE_X * W;
      }
    },

    startPicture: function(lampIndex) {
      if (lampIndex >= 0 && lampIndex < this.pictures.length) {
        this.pictures[lampIndex].drawProgress = 0.001;
      }
    },

    update: function(dt, gamePhase) {
      try {
        if (gamePhase !== 'ENDING') {
          for (var i = 0; i < this.pictures.length; i++) {
            var p = this.pictures[i];
            if (p.drawProgress > 0 && p.drawProgress < 1) {
              p.drawProgress = Math.min(1, p.drawProgress + dt / CONFIG.PICTURE_DRAW_DURATION);
            }
            if (p.songGlow > 0) p.songGlow = Math.max(0, p.songGlow - dt * 2);
          }
        } else {
          var elapsed = swarm.time - this.dawnStartTime;
          if (elapsed < CONFIG.ENDING_CONNECT_DURATION) {
            this.connectingProgress = elapsed / CONFIG.ENDING_CONNECT_DURATION;
            for (var i = 0; i < this.connectingLines.length; i++) {
              this.connectingLines[i].progress = clamp(this.connectingProgress * (i + 1) - i, 0, 1);
            }
          } else { this.connectingProgress = 1; for (var i = 0; i < this.connectingLines.length; i++) this.connectingLines[i].progress = 1; }

          if (elapsed >= CONFIG.ENDING_CONNECT_DURATION && elapsed < CONFIG.ENDING_CONNECT_DURATION + CONFIG.ENDING_DOOR_DURATION) {
            var t = (elapsed - CONFIG.ENDING_CONNECT_DURATION) / CONFIG.ENDING_DOOR_DURATION;
            this.doorOpenProgress = easeOutQuad(t);
          } else if (elapsed >= CONFIG.ENDING_CONNECT_DURATION + CONFIG.ENDING_DOOR_DURATION) {
            this.doorOpenProgress = 1;
          }

          if (elapsed >= CONFIG.ENDING_CONNECT_DURATION && elapsed < CONFIG.ENDING_CONNECT_DURATION + CONFIG.ENDING_DAWN_DURATION) {
            var t = (elapsed - CONFIG.ENDING_CONNECT_DURATION) / CONFIG.ENDING_DAWN_DURATION;
            dawnProgress = easeInOutQuad(t);
          } else if (elapsed >= CONFIG.ENDING_CONNECT_DURATION + CONFIG.ENDING_DAWN_DURATION) {
            dawnProgress = 1;
          }

          for (var i = 0; i < this.pictures.length; i++) {
            if (this.pictures[i].songGlow > 0) this.pictures[i].songGlow = Math.max(0, this.pictures[i].songGlow - dt * 2);
          }
        }
      } catch (e) { recordError(e, 'wallPictures.update'); }
    },

    draw: function(context, time) {
      try {
        var wallTop = H * 0.05;
        var wallBottom = H * 0.30;
        var wallHeight = wallBottom - wallTop;
        var picY = wallTop + wallHeight * 0.5;
        var picSize = W * CONFIG.PICTURE_SCALE;

        for (var i = 0; i < this.pictures.length; i++) {
          var p = this.pictures[i];
          if (p.drawProgress <= 0 && p.songGlow <= 0) continue;

          var alpha = p.drawProgress > 0 ? p.drawProgress : 0;
          var glowAlpha = p.songGlow * 0.5;

          context.save();
          context.translate(p.x, picY);
          context.globalAlpha = Math.max(alpha, glowAlpha);
          context.strokeStyle = CONFIG.WARM_WHITE;
          context.lineWidth = Math.max(1, W * 0.0025);
          context.lineCap = 'round'; context.lineJoin = 'round';

          if (glowAlpha > 0) { context.shadowColor = CONFIG.WARM_WHITE; context.shadowBlur = W * 0.02; }

          if (p.type === 'well') this.drawWell(context, picSize, alpha > 0 ? alpha : 1);
          else if (p.type === 'palm') this.drawPalmPicture(context, picSize, alpha > 0 ? alpha : 1);
          else if (p.type === 'door') this.drawDoor(context, picSize, alpha > 0 ? alpha : 1, p);

          context.shadowBlur = 0;
          context.restore();
        }

        if (this.connectingProgress > 0) {
          context.globalAlpha = 0.6 * this.connectingProgress;
          context.strokeStyle = CONFIG.WARM_WHITE;
          context.lineWidth = Math.max(1, W * 0.002);
          for (var i = 0; i < this.connectingLines.length; i++) {
            var line = this.connectingLines[i];
            if (line.progress <= 0) continue;
            var fromLamp = lamps.list[line.from];
            var toLamp = lamps.list[line.to];
            if (!fromLamp || !toLamp) continue;
            context.beginPath();
            context.moveTo(fromLamp.x, fromLamp.y);
            var cx = (fromLamp.x + toLamp.x) * 0.5;
            var cy = (fromLamp.y + toLamp.y) * 0.5 - H * 0.1;
            var endX = lerp(fromLamp.x, toLamp.x, line.progress);
            var endY = lerp(fromLamp.y, toLamp.y, line.progress);
            context.quadraticCurveTo(cx, cy, endX, endY);
            context.stroke();
          }
          context.globalAlpha = 1;
        }
      } catch (e) { recordError(e, 'wallPictures.draw'); }
    },

    drawWell: function(context, size, progress) {
      var w = size * 0.6, h = size * 0.3;
      var steps = Math.floor(40 * progress); if (steps < 2) return;
      context.beginPath();
      for (var s = 0; s <= steps; s++) {
        var t = s / steps, angle = t * TAU;
        var x = Math.cos(angle) * w, y = Math.sin(angle) * h;
        if (s === 0) context.moveTo(x, y); else context.lineTo(x, y);
      }
      context.closePath(); context.stroke();
      var postH = size * 0.5;
      if (steps > 10) { context.beginPath(); context.moveTo(-w * 0.6, h); context.lineTo(-w * 0.6, h - postH); context.stroke(); }
      if (steps > 15) { context.beginPath(); context.moveTo(w * 0.6, h); context.lineTo(w * 0.6, h - postH); context.stroke(); }
      if (steps > 20) { context.beginPath(); context.moveTo(-w * 0.6, h - postH); context.lineTo(w * 0.6, h - postH); context.stroke(); }
      if (steps > 25) { context.beginPath(); context.moveTo(0, h); context.lineTo(0, h + postH * 0.3); context.stroke(); }
    },

    drawPalmPicture: function(context, size, progress) {
      var steps = Math.floor(50 * progress); if (steps < 2) return;
      var trunkH = size * 0.7;
      context.beginPath(); context.moveTo(0, 0);
      for (var s = 0; s <= steps && s <= 20; s++) {
        var t = s / 20, angle = Math.sin(t * Math.PI) * 0.2;
        var y = -t * trunkH, x = angle * size * 0.15; context.lineTo(x, y);
      }
      context.stroke();
      var frondCount = 5;
      for (var f = 0; f < frondCount; f++) {
        var fSteps = Math.max(0, steps - 20 - f * 5); if (fSteps < 3) continue;
        var frondAngle = (f / frondCount) * TAU * 0.5 - TAU * 0.25;
        var frondLen = size * 0.4, frondWidth = size * 0.12;
        context.save(); context.rotate(frondAngle); context.beginPath(); context.moveTo(0, 0);
        for (var s = 0; s <= Math.min(fSteps, 20); s++) {
          var t = s / 20, x = t * frondLen, yOffset = Math.sin(t * Math.PI) * frondWidth; context.lineTo(x, yOffset);
        }
        context.stroke(); context.restore();
      }
    },

    drawDoor: function(context, size, progress, pictureObj) {
      // FIX: use pictureObj parameter instead of out-of-scope 'p'
      var w = size * 0.5, h = size * 0.7;
      var steps = Math.floor(40 * progress); if (steps < 2) return;
      context.beginPath();
      var frameSteps = Math.min(steps, 16);
      for (var s = 0; s <= frameSteps; s++) {
        var t = s / 16, x, y;
        if (t < 0.25) { x = lerp(-w, w, t * 4); y = -h; }
        else if (t < 0.5) { x = w; y = lerp(-h, h, (t - 0.25) * 4); }
        else if (t < 0.75) { x = lerp(w, -w, (t - 0.5) * 4); y = h; }
        else { x = -w; y = lerp(h, -h, (t - 0.75) * 4); }
        if (s === 0) context.moveTo(x, y); else context.lineTo(x, y);
      }
      context.closePath(); context.stroke();
      if (steps > 16) {
        var archSteps = Math.min(steps - 16, 20);
        context.beginPath();
        for (var s = 0; s <= archSteps; s++) {
          var t = s / archSteps, angle = t * Math.PI;
          var x = Math.sin(angle) * w, y = -h - Math.cos(angle) * h * 0.3;
          if (s === 0) context.moveTo(x, y); else context.lineTo(x, y);
        }
        context.stroke();
      }
      // Door opening animation - use pictureObj.type
      if (this.doorOpenProgress > 0 && pictureObj && pictureObj.type === 'door') {
        var openT = this.doorOpenProgress, innerW = w * 0.9, innerH = h * 0.9;
        context.globalAlpha = openT * 0.5;
        var grad = context.createRadialGradient(0, 0, 0, 0, 0, innerW * (0.5 + openT * 0.5));
        grad.addColorStop(0, 'rgba(255,243,214,' + (0.4 * openT) + ')'); grad.addColorStop(1, 'rgba(243,178,122,0)');
        context.fillStyle = grad; context.beginPath(); context.arc(0, 0, innerW * (0.5 + openT * 0.5), 0, TAU); context.fill();
        context.globalAlpha = 1; context.fillStyle = CONFIG.TERRACOTTA;
        var slideX = innerW * openT;
        context.beginPath(); context.moveTo(-innerW, -innerH); context.lineTo(-slideX, -innerH); context.lineTo(-slideX, innerH); context.lineTo(-innerW, innerH); context.closePath(); context.fill();
        context.beginPath(); context.moveTo(slideX, -innerH); context.lineTo(innerW, -innerH); context.lineTo(innerW, innerH); context.lineTo(slideX, innerH); context.closePath(); context.fill();
      }
    }
  };

  /* ============================================================
     LAMPS
     ============================================================ */
  var LAMP_HIDDEN = 0, LAMP_NEAR = 1, LAMP_AWAKE = 2;

  var lamps = {
    list: [], glimmerTimer: 0, hasWokenAny: false, allAwake: false, allAwakeTime: 0,

    init: function() {
      this.list = [];
      for (var i = 0; i < CONFIG.LAMP_POSITIONS.length; i++) {
        var pos = CONFIG.LAMP_POSITIONS[i];
        this.list.push({ x: pos.x * W, y: pos.y * H, state: LAMP_HIDDEN, wakeAnim: 0, glimmer: 0, noteIndex: i, particlesSpawned: false, songGlow: 0 });
      }
      this.glimmerTimer = 0; this.hasWokenAny = false; this.allAwake = false;
    },

    onResize: function() {
      for (var i = 0; i < this.list.length; i++) {
        var pos = CONFIG.LAMP_POSITIONS[i];
        this.list[i].x = pos.x * W; this.list[i].y = pos.y * H;
      }
    },

    update: function(dt, swarmX, swarmY, pulseReactions) {
      try {
        // Wake via pulse
        for (var i = 0; i < this.list.length; i++) {
          var l = this.list[i]; if (l.state === LAMP_AWAKE) continue;
          for (var r = 0; r < pulseReactions.length; r++) {
            var pr = pulseReactions[r];
            var dx = l.x - pr.x, dy = l.y - pr.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            var pulseRadius = W * (CONFIG.PULSE_MIN_RADIUS + CONFIG.PULSE_RANGE * pr.strength);
            if (dist <= pulseRadius && pr.strength >= CONFIG.LAMP_WAKE_STRENGTH) { this.wakeLamp(i, pr.strength); break; }
          }
        }

        // NEAR/HIDDEN
        var hintRad = CONFIG.LAMP_HINT_RADIUS * W;
        for (var i = 0; i < this.list.length; i++) {
          var l = this.list[i]; if (l.state === LAMP_AWAKE) continue;
          var dx = l.x - swarmX, dy = l.y - swarmY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          l.state = (dist < hintRad) ? LAMP_NEAR : LAMP_HIDDEN;
        }

        // Wake anim & song glow
        for (var i = 0; i < this.list.length; i++) {
          var l = this.list[i];
          if (l.wakeAnim > 0) l.wakeAnim = Math.min(1, l.wakeAnim + dt / CONFIG.LAMP_WAKE_DURATION);
          if (l.songGlow > 0) l.songGlow = Math.max(0, l.songGlow - dt * 2);
        }

        // Glimmer timer
        if (!this.hasWokenAny) {
          this.glimmerTimer += dt;
          if (this.glimmerTimer >= CONFIG.LAMP_GLIMMER_TIME) {
            var nearest = -1, nearestDist = Infinity;
            for (var i = 0; i < this.list.length; i++) {
              if (this.list[i].state !== LAMP_AWAKE) {
                var dx = this.list[i].x - swarmX, dy = this.list[i].y - swarmY;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < nearestDist) { nearestDist = dist; nearest = i; }
              }
            }
            if (nearest >= 0) this.list[nearest].glimmer = Math.min(1, this.list[nearest].glimmer + dt * 0.5);
          }
        } else this.glimmerTimer = 0;

        // All awake check
        var awakeCount = 0; for (var i = 0; i < this.list.length; i++) if (this.list[i].state === LAMP_AWAKE) awakeCount++;
        if (awakeCount === 3 && !this.allAwake) {
          this.allAwake = true; this.allAwakeTime = swarm.time;
          recording.phase = 'ENDING'; wallPictures.dawnStartTime = swarm.time; audio.startDawnPad();
        }

        this.updateAudioHum(swarmX, swarmY);
      } catch (e) { recordError(e, 'lamps.update'); }
    },

    wakeLamp: function(index, pulseStrength) {
      var l = this.list[index]; if (l.state === LAMP_AWAKE) return;
      l.state = LAMP_AWAKE; l.wakeAnim = 0.001; this.hasWokenAny = true; this.glimmerTimer = 0;
      world.lampLights.push({ x: l.x, y: l.y, radius: CONFIG.LAMP_LIGHT_RADIUS * W });
      audio.playLampNote(l.noteIndex);
      try { if (navigator.vibrate) navigator.vibrate(20); } catch (e) {}
      recording.recordLampWake(l.x, l.y, l.noteIndex, l.noteIndex);
      wallPictures.startPicture(index);
    },

    updateAudioHum: function(swarmX, swarmY) {
      var nearest = -1, nearestDist = Infinity;
      for (var i = 0; i < this.list.length; i++) {
        if (this.list[i].state !== LAMP_AWAKE) {
          var dx = this.list[i].x - swarmX, dy = this.list[i].y - swarmY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < nearestDist) { nearestDist = dist; nearest = i; }
        }
      }
      if (nearest >= 0) {
        var maxDist = CONFIG.LAMP_HINT_RADIUS * W * 1.5;
        audio.updateHum(nearest, nearestDist, maxDist);
        if (nearestDist < W * 0.08 && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
      } else { audio.stopHum(); }
    },

    draw: function(context, time) {
      try {
        for (var i = 0; i < this.list.length; i++) {
          var l = this.list[i];
          if (l.state === LAMP_AWAKE) {
            var pulseGlow = 0.5 + 0.5 * Math.sin(finite(time, 0) * 2);
            var radius = CONFIG.LAMP_LIGHT_RADIUS * W * (1 + pulseGlow * 0.1);
            var glowA = 0.4 + pulseGlow * 0.2 + l.songGlow * 0.5;
            context.globalAlpha = Math.min(1, glowA);
            context.drawImage(glowWarm, l.x - radius, l.y - radius, radius * 2, radius * 2);
            context.globalAlpha = 0.8; context.fillStyle = CONFIG.WARM_WHITE;
            context.beginPath(); context.arc(l.x, l.y, W * 0.015, 0, TAU); context.fill();
          } else if (l.state === LAMP_NEAR) {
            var breathe = 0.5 + 0.5 * Math.sin(finite(time, 0) * 1.5);
            var radius = W * 0.08 * (0.8 + 0.2 * breathe);
            var glimmerBoost = l.glimmer * 0.5;
            context.globalAlpha = (0.1 + 0.15 * breathe + glimmerBoost);
            context.drawImage(glowWarm, l.x - radius, l.y - radius, radius * 2, radius * 2);
          } else if (l.state === LAMP_HIDDEN && l.glimmer > 0) {
            var radius = W * 0.04;
            context.globalAlpha = 0.05 + l.glimmer * 0.1;
            context.drawImage(glowWarm, l.x - radius, l.y - radius, radius * 2, radius * 2);
          }
          if (l.wakeAnim > 0 && l.wakeAnim < 1) {
            var t = l.wakeAnim, easeT = easeOutQuad(t);
            var flareR = W * 0.2 * easeT;
            context.globalAlpha = (1 - t) * 0.6; context.strokeStyle = CONFIG.WARM_WHITE; context.lineWidth = 3 * (1 - t);
            context.beginPath(); context.arc(l.x, l.y, flareR, 0, TAU); context.stroke();
            if (!l.particlesSpawned && t > 0.3) { l.particlesSpawned = true; swarm.addParticles(l.x, l.y, CONFIG.LAMP_PARTICLES_GAIN); }
          }
        }
        context.globalAlpha = 1;
      } catch (e) { recordError(e, 'lamps.draw'); }
    }
  };

  /* ============================================================
     MOTHS
     ============================================================ */
  var moths = [];
  for (var m = 0; m < CONFIG.MOTH_COUNT; m++) {
    moths.push({ x: Math.random() * W, y: Math.random() * H, vx: rand(-1, 1) * CONFIG.MOTH_SPEED * W, vy: rand(-1, 1) * CONFIG.MOTH_SPEED * W, wingPhase: Math.random() * TAU, size: rand(0.8, 1.4), color: Math.random() < 0.5 ? 'warm' : 'cool' });
  }

  function updateMoths(dt, pulseReactions) {
    try {
      for (var i = 0; i < moths.length; i++) {
        var m = moths[i]; m.wingPhase += CONFIG.MOTH_WING_SPEED * dt; m.x += m.vx * dt; m.y += m.vy * dt;
        for (var r = 0; r < pulseReactions.length; r++) {
          var pr = pulseReactions[r]; var dx = m.x - pr.x, dy = m.y - pr.y; var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < W * 0.5 && dist > 0.001) { var force = (1 - dist / (W * 0.5)) * pr.strength * 0.5 * W; m.vx += (dx / dist) * force * dt; m.vy += (dy / dist) * force * dt; }
        }
        m.vx *= Math.pow(0.95, dt * 60); m.vy *= Math.pow(0.95, dt * 60);
        if (m.x < -50) m.x = W + 50; if (m.x > W + 50) m.x = -50;
        if (m.y < -50) m.y = H + 50; if (m.y > H + 50) m.y = -50;
      }
    } catch (e) { recordError(e, 'updateMoths'); }
  }

  function drawMoth(context, m, lightAlpha) {
    var alpha = clamp(finite(lightAlpha, 0) * 0.8 + 0.05, 0, 1); if (alpha < 0.05) return;
    var wingSpread = Math.sin(m.wingPhase) * 0.5 + 0.5;
    var s = CONFIG.PARTICLE_SIZE * W * 0.4 * m.size;
    var wingW = s * (0.5 + wingSpread * 0.8), wingH = s * 0.3;
    context.globalAlpha = alpha; context.fillStyle = m.color === 'warm' ? CONFIG.WARM_WHITE : CONFIG.TURQUOISE;
    context.beginPath(); context.ellipse(m.x, m.y, s * 0.3, s * 0.15, 0, 0, TAU); context.fill();
    context.beginPath(); context.ellipse(m.x - s * 0.2, m.y, wingW, wingH, -0.3, 0, TAU); context.fill();
    context.beginPath(); context.ellipse(m.x + s * 0.2, m.y, wingW, wingH, 0.3, 0, TAU); context.fill();
  }

  function getLightAtPoint(x, y) {
    var maxLight = 0;
    var lightRad = (swarm.state === GATHER) ? CONFIG.LIGHT_RADIUS_GATHER * W : CONFIG.LIGHT_RADIUS * W;
    for (var i = 0; i < swarm.active; i++) {
      var dx = x - swarm.px[i], dy = y - swarm.py[i]; var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < lightRad) maxLight = Math.max(maxLight, 1 - dist / lightRad);
    }
    for (var j = 0; j < world.lampLights.length; j++) {
      var l = world.lampLights[j]; var dx = x - l.x, dy = y - l.y; var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < l.radius) maxLight = Math.max(maxLight, (1 - dist / l.radius) * 0.7);
    }
    return maxLight;
  }

  /* ============================================================
     ONBOARDING HINTS
     ============================================================ */
  var onboarding = {
    lastTouchTime: 0, ghostPhase: 0, ghostProgress: 0, ghostDirection: 1, hintTimer: 0, hasPulsed: false, ghostTargetLamp: 0,
    reset: function() { this.lastTouchTime = performance.now() / 1000; this.ghostPhase = 0; this.ghostProgress = 0; this.ghostDirection = 1; this.hintTimer = 0; this.hasPulsed = false; },
    onTouch: function() { this.lastTouchTime = performance.now() / 1000; },
    onPulse: function() { this.hasPulsed = true; },
    update: function(dt, swarmX, swarmY) {
      if (recording.phase !== 'PLAYING') return;
      var now = performance.now() / 1000; var idleTime = now - this.lastTouchTime;
      if (idleTime >= CONFIG.GHOST_DELAY && !this.hasPulsed) {
        var lamp = lamps.list[this.ghostTargetLamp]; var cycleSpeed = 0.3;
        this.ghostProgress += this.ghostDirection * dt / cycleSpeed;
        if (this.ghostProgress >= 1) { this.ghostProgress = 1; this.ghostDirection = -1; }
        else if (this.ghostProgress <= 0) { this.ghostProgress = 0; this.ghostDirection = 1; }
        this.ghostPhase = 1;
      } else { this.ghostPhase = Math.max(0, this.ghostPhase - dt * 2); this.ghostProgress = 0; this.ghostDirection = 1; }
      var lamp1 = lamps.list[0]; var dx = swarmX - lamp1.x, dy = swarmY - lamp1.y; var distToLamp1 = Math.sqrt(dx * dx + dy * dy); var hintDist = CONFIG.HINT_DISTANCE * W;
      if (!this.hasPulsed && distToLamp1 < hintDist && swarm.state !== GATHER) this.hintTimer += dt; else this.hintTimer = 0;
    },
    drawGhost: function(context) {
      if (this.ghostPhase <= 0) return;
      var lamp = lamps.list[this.ghostTargetLamp];
      var x = swarm.leaderX + (lamp.x - swarm.leaderX) * this.ghostProgress;
      var y = swarm.leaderY + (lamp.y - swarm.leaderY) * this.ghostProgress;
      var alpha = this.ghostPhase * 0.3; var pulse = 0.7 + 0.3 * Math.sin(performance.now() / 200);
      context.globalAlpha = alpha;
      context.drawImage(glowWarm, x - W * 0.04 * pulse, y - W * 0.04 * pulse, W * 0.08 * pulse, W * 0.08 * pulse);
    },
    drawHint: function(context) {
      if (this.hintTimer < CONFIG.HINT_DELAY || this.hasPulsed) return;
      var t = clamp((this.hintTimer - CONFIG.HINT_DELAY) / 2, 0, 1);
      var alpha = t * 0.4; var radius = lerp(W * 0.15, W * 0.06, t);
      context.globalAlpha = alpha; context.strokeStyle = CONFIG.WARM_WHITE; context.lineWidth = 2;
      context.beginPath(); context.arc(swarm.leaderX, swarm.leaderY, radius, 0, TAU); context.stroke();
    }
  };

  /* ============================================================
     RECORDING
     ============================================================ */
  var recording = { path: [], pulses: [], lampWakes: [], lastRecordTime: 0, phase: 'PLAYING', nightCount: 0, songPlayed: false, songNotes: [], songPulses: [],
    reset: function() { this.path = []; this.pulses = []; this.lampWakes = []; this.lastRecordTime = 0; this.phase = 'PLAYING'; this.songPlayed = false; this.songNotes = []; this.songPulses = []; },
    recordLeader: function(x, y, speed, t) { if (t - this.lastRecordTime >= CONFIG.RECORD_INTERVAL) { this.path.push({ x: x / W, y: y / H, speed: speed, t: t }); this.lastRecordTime = t; } },
    recordPulse: function(x, y, strength, t) { this.pulses.push({ x: x / W, y: y / H, strength: strength, t: t }); },
    recordLampWake: function(x, y, lampIndex, note, t) { this.lampWakes.push({ x: x / W, y: y / H, lampIndex: lampIndex, note: note, t: t }); }
  };

  /* ============================================================
     AUTO-PLAY SIMULATION (for testing)
     ============================================================ */
  var autoPlay = {
    active: false, step: 0, stepTimer: 0, steps: [], runCount: 0, maxRuns: 5
  };

  /* ============================================================
     INPUT + DEBUG TRIPLE-TAP + AUTO-PLAY TRIGGER
     ============================================================ */
  var input = { down: false, id: null, x: 0, y: 0, speed: 0, lastMoveTime: 0, lastTapTime: 0, lastTapX: 0, lastTapY: 0 };
  var debugPressTimer = 0, debugPressActive = false;

  // Auto-play simulation state
  var autoPlay = {
    active: false,
    step: 0,
    stepTimer: 0,
    steps: [],
    runCount: 0,
    maxRuns: 5
  };

  function startAutoPlay() {
    if (autoPlay.active) return;
    autoPlay.active = true;
    autoPlay.step = 0;
    autoPlay.stepTimer = 0;
    autoPlay.runCount = 0;
    autoPlay.maxRuns = 5;
    autoPlay.steps = [
      { action: 'pulse', x: lamps.list[0].x, y: lamps.list[0].y, strength: 1.0, delay: 0.5 },  // lamp 1
      { action: 'pulse', x: lamps.list[1].x, y: lamps.list[1].y, strength: 1.0, delay: 2.0 },  // lamp 2
      { action: 'pulse', x: lamps.list[2].x, y: lamps.list[2].y, strength: 1.0, delay: 2.0 },  // lamp 3
      { action: 'wait', duration: 14.0 },  // wait for ending + song
      { action: 'reset' }  // play again
    ];
    console.log('[AutoPlay] Started');
  }

  function updateAutoPlay(dt) {
    if (!autoPlay.active) return;
    autoPlay.stepTimer += dt;
    var step = autoPlay.steps[autoPlay.step];
    if (!step) { autoPlay.active = false; return; }

    if (step.action === 'pulse' && autoPlay.stepTimer >= step.delay) {
      // Simulate pulse at lamp position
      swarm.leaderX = step.x;
      swarm.leaderY = step.y;
      swarm.energy = 1.0; // max strength
      swarm.state = GATHER;
      swarm.releasePulse();
      console.log('[AutoPlay] Pulse at lamp ' + (autoPlay.step + 1));
      autoPlay.step++;
      autoPlay.stepTimer = 0;
    } else if (step.action === 'wait' && autoPlay.stepTimer >= step.duration) {
      autoPlay.step++;
      autoPlay.stepTimer = 0;
    } else if (step.action === 'reset') {
      fullReset();
      autoPlay.runCount++;
      if (autoPlay.runCount >= autoPlay.maxRuns) {
        autoPlay.active = false;
        console.log('[AutoPlay] Completed ' + autoPlay.maxRuns + ' runs');
      } else {
        autoPlay.step = 0;
        autoPlay.stepTimer = 0;
        autoPlay.steps = [
          { action: 'pulse', x: lamps.list[0].x, y: lamps.list[0].y, strength: 1.0, delay: 0.5 },
          { action: 'pulse', x: lamps.list[1].x, y: lamps.list[1].y, strength: 1.0, delay: 2.0 },
          { action: 'pulse', x: lamps.list[2].x, y: lamps.list[2].y, strength: 1.0, delay: 2.0 },
          { action: 'wait', duration: 14.0 },
          { action: 'reset' }
        ];
      }
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (input.id !== null) return;
    input.id = e.pointerId; input.down = true; input.x = e.clientX; input.y = e.clientY; input.speed = 0; input.lastMoveTime = performance.now();

    // Long-press top-right for 2s = auto-play test
    var now = performance.now();
    var debugZone = W * 0.15;
    if (input.x > W - debugZone && input.y < debugZone) {
      debugPressActive = true;
      debugPressTimer = now;
    }

    // Triple-tap bottom-left for debug overlay
    if (now - debugLastTap < 500 && input.x < debugZone && input.y > H - debugZone && input.lastTapX < debugZone && input.lastTapY > H - debugZone) {
      debugTapCount++;
      if (debugTapCount >= 3) { toggleDebugOverlay(); debugTapCount = 0; }
    } else { debugTapCount = 1; }
    debugLastTap = now; input.lastTapTime = now; input.lastTapX = input.x; input.lastTapY = input.y;

    // Double-tap top-left reset
    var resetZone = CONFIG.DOUBLE_TAP_RADIUS * W;
    if (now / 1000 - input.lastTapTime < CONFIG.DOUBLE_TAP_WINDOW && input.x < resetZone && input.y < resetZone && input.lastTapX < resetZone && input.lastTapY < resetZone) { fullReset(); }

    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    if (recording.phase === 'PLAYING') swarm.onPointerDown(input.x, input.y);
    onboarding.onTouch(); audio.resume(); e.preventDefault();
  }, { passive: false });

  canvas.addEventListener('pointermove', function (e) {
    if (input.id !== e.pointerId) return;
    var now = performance.now(); var dx = e.clientX - input.x, dy = e.clientY - input.y; var dt = Math.max(0.001, (now - input.lastMoveTime) / 1000);
    var inst = Math.sqrt(dx * dx + dy * dy) / dt; input.speed = lerp(input.speed, inst, 0.5); input.x = e.clientX; input.y = e.clientY; input.lastMoveTime = now;
    if (recording.phase === 'PLAYING') swarm.onPointerMove(input.x, input.y); onboarding.onTouch(); e.preventDefault();
  }, { passive: false });

  function endPointer(e, cancelled) {
    if (input.id !== e.pointerId) return;
    var now = performance.now();
    if (debugPressActive && now - debugPressTimer >= 2000) {
      // Long press detected - start auto-play
      debugPressActive = false;
      startAutoPlay();
    } else {
      debugPressActive = false;
    }
    input.down = false; input.id = null; input.speed = 0;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    if (recording.phase === 'PLAYING') { if (cancelled) swarm.onPointerCancel(); else swarm.onPointerUp(); }
    e.preventDefault();
  }

  canvas.addEventListener('pointermove', function (e) {
    if (input.id !== e.pointerId) return;
    var now = performance.now(); var dx = e.clientX - input.x, dy = e.clientY - input.y; var dt = Math.max(0.001, (now - input.lastMoveTime) / 1000);
    var inst = Math.sqrt(dx * dx + dy * dy) / dt; input.speed = lerp(input.speed, inst, 0.5); input.x = e.clientX; input.y = e.clientY; input.lastMoveTime = now;
    if (recording.phase === 'PLAYING') swarm.onPointerMove(input.x, input.y); onboarding.onTouch(); e.preventDefault();
  }, { passive: false });

  function endPointer(e, cancelled) {
    if (input.id !== e.pointerId) return; input.down = false; input.id = null; input.speed = 0;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    if (recording.phase === 'PLAYING') { if (cancelled) swarm.onPointerCancel(); else swarm.onPointerUp(); }
    e.preventDefault();
  }

  canvas.addEventListener('pointerup', function (e) { endPointer(e, false); }, { passive: false });
  canvas.addEventListener('pointercancel', function (e) { endPointer(e, true); }, { passive: false });

  window.addEventListener('blur', function () { if (input.id !== null) { input.down = false; input.id = null; input.speed = 0; swarm.onPointerCancel(); } });
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });

  function fullReset() {
    try { swarm.init(); } catch (e) { recordError(e, 'fullReset.swarm'); }
    try { world.pulseReactions = []; world.lampLights = []; world.dust = []; for (var d = 0; d < CONFIG.DUST_COUNT; d++) world.dust.push({ x: Math.random() * W, y: Math.random() * H, vx: rand(-1, 1) * CONFIG.DUST_SPEED * W, vy: rand(-1, 1) * CONFIG.DUST_SPEED * W, size: rand(0.5, 1.5), alpha: rand(0.1, 0.4) }); } catch (e) { recordError(e, 'fullReset.world'); }
    try { lamps.init(); } catch (e) { recordError(e, 'fullReset.lamps'); }
    try { wallPictures.init(); } catch (e) { recordError(e, 'fullReset.wallPictures'); }
    try { onboarding.reset(); } catch (e) { recordError(e, 'fullReset.onboarding'); }
    try { recording.reset(); } catch (e) { recordError(e, 'fullReset.recording'); }
    try { audio.stopHum(); audio.stopDawnPad(); } catch (e) { recordError(e, 'fullReset.audio'); }
    dawnProgress = 0;
  }

  /* ============================================================
     SWARM
     ============================================================ */
  var FLOW = 0, GATHER = 1;

  var swarm = {
    ready: false, state: FLOW, energy: 0, gatherTimer: 0, time: 0,
    leaderX: 0, leaderY: 0, targetX: 0, targetY: 0, active: CONFIG.START_PARTICLES,
    px: new Float32Array(CONFIG.MAX_PARTICLES), py: new Float32Array(CONFIG.MAX_PARTICLES),
    vx: new Float32Array(CONFIG.MAX_PARTICLES), vy: new Float32Array(CONFIG.MAX_PARTICLES),
    ox: new Float32Array(CONFIG.MAX_PARTICLES), oy: new Float32Array(CONFIG.MAX_PARTICLES),
    stiff: new Float32Array(CONFIG.MAX_PARTICLES), damp: new Float32Array(CONFIG.MAX_PARTICLES),
    size: new Float32Array(CONFIG.MAX_PARTICLES), pulses: [], flash: 0,

    init: function () {
      this.active = CONFIG.START_PARTICLES; this.leaderX = W * 0.5; this.leaderY = H * 0.85;
      this.targetX = this.leaderX; this.targetY = this.leaderY;
      for (var i = 0; i < CONFIG.MAX_PARTICLES; i++) {
        var a = Math.random() * TAU, r = Math.sqrt(Math.random());
        this.ox[i] = Math.cos(a) * r; this.oy[i] = Math.sin(a) * r;
        this.stiff[i] = rand(CONFIG.SPRING_MIN, CONFIG.SPRING_MAX);
        this.damp[i] = rand(CONFIG.DAMP_MIN, CONFIG.DAMP_MAX);
        this.size[i] = rand(0.6, 1.4);
        var spread = CONFIG.BASE_SPREAD * W;
        this.px[i] = this.leaderX + this.ox[i] * spread; this.py[i] = this.leaderY + this.oy[i] * spread;
        this.vx[i] = 0; this.vy[i] = 0;
      }
      this.ready = true;
    },

    onResize: function (sx, sy) {
      for (var i = 0; i < CONFIG.MAX_PARTICLES; i++) { this.px[i] *= sx; this.py[i] *= sy; }
      this.leaderX *= sx; this.leaderY *= sy; this.targetX *= sx; this.targetY *= sy; this.pulses.length = 0; this.flash = 0;
    },

    onPointerDown: function (x, y) { this.targetX = x; this.targetY = y; this.state = FLOW; this.energy = 0; this.gatherTimer = 0; },
    onPointerMove: function (x, y) { this.targetX = x; this.targetY = y; },

    onPointerUp: function () {
      if (this.state === GATHER && this.energy >= CONFIG.MIN_PULSE_ENERGY) this.releasePulse();
      else { this.state = FLOW; this.energy = 0; this.gatherTimer = 0; }
    },

    onPointerCancel: function () { this.state = FLOW; this.energy = 0; this.gatherTimer = 0; },

    releasePulse: function () {
      var strength = clamp(this.energy, 0, 1); var cx = this.leaderX; var cy = this.leaderY;
      this.pulses.push({ x: cx, y: cy, strength: strength, age: 0 });
      if (this.pulses.length > CONFIG.PULSE_MAX) this.pulses.shift();

      var burst = CONFIG.PULSE_BURST * W * strength;
      for (var i = 0; i < this.active; i++) {
        var dx = this.px[i] - cx, dy = this.py[i] - cy; var d = Math.sqrt(dx * dx + dy * dy) + 0.001;
        var falloff = 1 / (1 + d / (W * 0.25));
        this.vx[i] += (dx / d) * burst * falloff; this.vy[i] += (dy / d) * burst * falloff;
      }
      world.addPulseReaction(cx, cy, strength); audio.playPulseSound(strength);
      recording.recordPulse(cx, cy, strength, this.time); onboarding.onPulse();
      this.flash = Math.min(1, this.flash + 0.5 + 0.5 * strength); this.state = FLOW; this.energy = 0; this.gatherTimer = 0;
    },

    addParticles: function(x, y, count) {
      var toAdd = Math.min(count, CONFIG.MAX_PARTICLES - this.active);
      for (var i = 0; i < toAdd; i++) {
        var idx = this.active + i; var a = Math.random() * TAU; var r = Math.sqrt(Math.random());
        this.ox[idx] = Math.cos(a) * r; this.oy[idx] = Math.sin(a) * r;
        this.stiff[idx] = rand(CONFIG.SPRING_MIN, CONFIG.SPRING_MAX);
        this.damp[idx] = rand(CONFIG.DAMP_MIN, CONFIG.DAMP_MAX);
        this.size[idx] = rand(0.6, 1.4);
        var spread = CONFIG.BASE_SPREAD * W * 0.5;
        this.px[idx] = x + this.ox[idx] * spread; this.py[idx] = y + this.oy[idx] * spread;
        this.vx[idx] = rand(-1, 1) * W * 0.5; this.vy[idx] = rand(-1, 1) * W * 0.5;
      }
      this.active += toAdd;
    },

    update: function (dt) {
      try {
        this.time += dt;

        if (recording.phase === 'ENDING') {
          var elapsed = this.time - wallPictures.dawnStartTime;
          if (elapsed < CONFIG.ENDING_SWARM_RISE_DURATION) { this.leaderY -= H * 0.15 * dt / CONFIG.ENDING_SWARM_RISE_DURATION; }
          var ang = CONFIG.IDLE_ORBIT_SPEED * dt * 0.3; var ca = Math.cos(ang), sa = Math.sin(ang);
          for (var j = 0; j < this.active; j++) { var ox = this.ox[j], oy = this.oy[j]; this.ox[j] = ox * ca - oy * sa; this.oy[j] = ox * sa + oy * ca; }
        } else if (input.down) {
          var k = 1 - Math.exp(-dt * CONFIG.LEADER_SMOOTHING);
          this.leaderX += (this.targetX - this.leaderX) * k; this.leaderY += (this.targetY - this.leaderY) * k;
        } else {
          var ang = CONFIG.IDLE_ORBIT_SPEED * dt; var ca = Math.cos(ang), sa = Math.sin(ang);
          for (var j = 0; j < this.active; j++) { var ox = this.ox[j], oy = this.oy[j]; this.ox[j] = ox * ca - oy * sa; this.oy[j] = ox * sa + oy * ca; }
          this.leaderX += Math.cos(this.time * 0.23) * W * CONFIG.IDLE_DRIFT * dt;
          this.leaderY += Math.sin(this.time * 0.19) * H * CONFIG.IDLE_DRIFT * dt;
        }

        var margin = W * 0.03; this.leaderX = clamp(this.leaderX, margin, W - margin); this.leaderY = clamp(this.leaderY, margin, H - margin);

        var speed = input.speed;
        if (input.down && (performance.now() - input.lastMoveTime) > 120) speed *= Math.exp(-dt * 10);
        var stillSpeed = CONFIG.GATHER_SPEED * (W / CONFIG.SPEED_REF_WIDTH);

        if (recording.phase === 'PLAYING' && input.down) {
          if (this.state === GATHER) { if (speed >= stillSpeed) { this.state = FLOW; this.energy = 0; this.gatherTimer = 0; } }
          else { if (speed < stillSpeed) { this.gatherTimer += dt; if (this.gatherTimer >= CONFIG.GATHER_DELAY) { this.state = GATHER; this.energy = 0; this.gatherTimer = 0; } } else this.gatherTimer = 0; }
        } else this.gatherTimer = 0;

        if (this.state === GATHER) this.energy = Math.min(1, this.energy + dt / CONFIG.GATHER_FILL_TIME);
        else this.energy = Math.max(0, this.energy - dt * 2);

        var spread = (this.state === GATHER ? CONFIG.GATHER_SPREAD : CONFIG.BASE_SPREAD) * W;
        var stretch = 1 + clamp(speed / (W * 1.2), 0, 1) * CONFIG.SPEED_STRETCH; spread *= stretch;
        if (this.state === GATHER) spread *= 1 + Math.sin(this.time * CONFIG.BREATHE_SPEED) * CONFIG.BREATHE_AMOUNT;

        var px = this.px, py = this.py, vx = this.vx, vy = this.vy;
        var ox = this.ox, oy = this.oy, stiff = this.stiff, damp = this.damp;
        var lx = this.leaderX, ly = this.leaderY;
        for (var i = 0; i < this.active; i++) {
          var tx = lx + ox[i] * spread, ty = ly + oy[i] * spread;
          var ax = stiff[i] * (tx - px[i]) - damp[i] * vx[i];
          var ay = stiff[i] * (ty - py[i]) - damp[i] * vy[i];
          vx[i] += ax * dt; vy[i] += ay * dt; px[i] += vx[i] * dt; py[i] += vy[i] * dt;
        }

        for (var p = this.pulses.length - 1; p >= 0; p--) { this.pulses[p].age += dt; if (this.pulses[p].age >= CONFIG.PULSE_DURATION) this.pulses.splice(p, 1); }
        this.flash = Math.max(0, this.flash - dt * 2.5);

        if (recording.phase === 'PLAYING') {
          var leaderSpeed = Math.sqrt(Math.pow(this.leaderX - (this.lastLeaderX || this.leaderX), 2) + Math.pow(this.leaderY - (this.lastLeaderY || this.leaderY), 2)) / dt;
          this.lastLeaderX = this.leaderX; this.lastLeaderY = this.leaderY;
          recording.recordLeader(this.leaderX, this.leaderY, leaderSpeed, this.time);
        }
      } catch (e) { recordError(e, 'swarm.update'); }
    },

    draw: function (dt) {
      try {
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.drawImage(bgCanvas, 0, 0, W, H);
        updateDarknessLayer(dt);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.drawImage(darknessCanvas, 0, 0, W, H);
        world.drawPulseReactions(ctx); wallPictures.draw(ctx, this.time); lamps.draw(ctx, this.time);

        var fade = 1 - Math.pow(1 - CONFIG.TRAIL_FADE, dt * 60);
        trailCtx.globalCompositeOperation = 'destination-out'; trailCtx.globalAlpha = fade; trailCtx.fillStyle = '#000000'; trailCtx.fillRect(0, 0, W, H);

        var warmA = this.state === GATHER ? (0.25 + 0.6 * this.energy) : 0.12;
        var coolA = 0.55 - (this.state === GATHER ? 0.25 * this.energy : 0);
        var baseSize = CONFIG.PARTICLE_SIZE * W;
        trailCtx.globalCompositeOperation = 'lighter';
        for (var i = 0; i < this.active; i++) {
          var s = baseSize * this.size[i]; var x = this.px[i] - s / 2; var y = this.py[i] - s / 2;
          trailCtx.globalAlpha = coolA * 0.5; trailCtx.drawImage(glowTurquoise, x, y, s, s);
          trailCtx.globalAlpha = warmA * 0.5; trailCtx.drawImage(glowWarm, x, y, s, s);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.drawImage(trailCanvas, 0, 0, W, H);
        for (var k = 0; k < this.active; k++) {
          var s2 = baseSize * this.size[k]; var x2 = this.px[k] - s2 / 2; var y2 = this.py[k] - s2 / 2;
          ctx.globalAlpha = coolA; ctx.drawImage(glowTurquoise, x2, y2, s2, s2);
          ctx.globalAlpha = warmA; ctx.drawImage(glowWarm, x2, y2, s2, s2);
        }
        for (var m = 0; m < moths.length; m++) { var lightA = getLightAtPoint(moths[m].x, moths[m].y); drawMoth(ctx, moths[m], lightA); }
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = CONFIG.WARM_WHITE;
        for (var d = 0; d < world.dust.length; d++) { var dust = world.dust[d]; var lightA = getLightAtPoint(dust.x, dust.y); var alpha = dust.alpha * (0.2 + lightA * 0.8); if (alpha > 0.02) { ctx.globalAlpha = alpha; ctx.beginPath(); ctx.arc(dust.x, dust.y, dust.size, 0, TAU); ctx.fill(); } }
        if (this.state === GATHER) { var t = this.energy; var radius = lerp(W * 0.13, W * 0.05, t); ctx.globalAlpha = 0.15 + 0.4 * t; ctx.strokeStyle = CONFIG.WARM_WHITE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(this.leaderX, this.leaderY, radius, 0, TAU); ctx.stroke(); var gs = W * 0.15 * (0.6 + 0.8 * t); ctx.globalAlpha = 0.25 + 0.45 * t; ctx.drawImage(glowWarm, this.leaderX - gs / 2, this.leaderY - gs / 2, gs, gs); }
        for (var q = 0; q < this.pulses.length; q++) {
          var pulse = this.pulses[q]; var pt = clamp(pulse.age / CONFIG.PULSE_DURATION, 0, 1);
          var finalR = W * (CONFIG.PULSE_MIN_RADIUS + CONFIG.PULSE_RANGE * pulse.strength);
          var r = finalR * easeOutCubic(pt); var alpha = (1 - pt) * (0.35 + 0.55 * pulse.strength);
          ctx.globalAlpha = alpha; ctx.strokeStyle = CONFIG.WARM_WHITE; ctx.lineWidth = 2 + 4 * (1 - pt); ctx.beginPath(); ctx.arc(pulse.x, pulse.y, r, 0, TAU); ctx.stroke();
          ctx.globalAlpha = alpha * 0.5; ctx.strokeStyle = CONFIG.TURQUOISE; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(pulse.x, pulse.y, r * 0.92, 0, TAU); ctx.stroke();
        }
        if (this.flash > 0) { ctx.globalAlpha = this.flash * 0.10; ctx.fillStyle = CONFIG.WARM_WHITE; ctx.fillRect(0, 0, W, H); }
        onboarding.drawGhost(ctx); onboarding.drawHint(ctx);
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      } catch (e) { recordError(e, 'swarm.draw'); }
    }
  };

  /* ============================================================
     MAIN LOOP — schedules next frame FIRST, then try/catch each subsystem
     ============================================================ */
  var last = performance.now(); var paused = false; var qualityDone = false; var perfTime = 0; var perfFrames = 0;

  function loop(now) {
    requestAnimationFrame(loop); // Schedule NEXT frame FIRST - never drop frames

    if (paused) { last = now; updateDebugOverlay(); return; }

    var rawDt = (now - last) / 1000; last = now; if (rawDt < 0) rawDt = 0;

    if (!qualityDone) {
      perfTime += Math.min(rawDt, 0.1); perfFrames++;
      if (perfTime >= 2) { var avg = perfTime / perfFrames; if (avg > 0.024) { swarm.active = Math.max(24, Math.floor(swarm.active * 0.7)); CONFIG.DARKNESS_HALF_RES = true; moths.length = Math.floor(moths.length * 0.7); } qualityDone = true; }
    }

    var dt = Math.min(rawDt, CONFIG.MAX_DT); if (dt <= 0) dt = 0.001;

    // Track frame time for FPS
    loopDtSamples.push(dt); if (loopDtSamples.length > 60) loopDtSamples.shift();
    var sum = 0; for (var i = 0; i < loopDtSamples.length; i++) sum += loopDtSamples[i];
    loopAvgDt = sum / loopDtSamples.length;

    // Soft reset on repeated errors
    if (softResetPending) { softResetPending = false; fullReset(); }

    // Each subsystem in its own try/catch
    try { swarm.update(dt); } catch (e) { recordError(e, 'loop.swarm.update'); }
    try { world.update(dt); } catch (e) { recordError(e, 'loop.world.update'); }
    try { lamps.update(dt, swarm.leaderX, swarm.leaderY, world.pulseReactions); } catch (e) { recordError(e, 'loop.lamps.update'); }
    try { wallPictures.update(dt, recording.phase); } catch (e) { recordError(e, 'loop.wallPictures.update'); }
    try { updateMoths(dt, world.pulseReactions); } catch (e) { recordError(e, 'loop.updateMoths'); }
    try { onboarding.update(dt, swarm.leaderX, swarm.leaderY); } catch (e) { recordError(e, 'loop.onboarding.update'); }
    try { updateAutoPlay(dt); } catch (e) { recordError(e, 'loop.autoPlay'); }

    // Song playback trigger
    if (recording.phase === 'ENDING' && !recording.songPlayed) {
      try { playSong(); recording.songPlayed = true; } catch (e) { recordError(e, 'loop.playSong'); }
    }

    // Ending complete
    if (recording.phase === 'ENDING') {
      try { var elapsed = swarm.time - wallPictures.dawnStartTime; if (elapsed >= CONFIG.ENDING_TOTAL_DURATION) recording.phase = 'SUMMARY'; } catch (e) { recordError(e, 'loop.endingCheck'); }
    }

    try { swarm.draw(dt); } catch (e) { recordError(e, 'loop.swarm.draw'); }
    updateDebugOverlay();
  }

  function playSong() {
    var notes = [];
    for (var i = 0; i < recording.lampWakes.length; i++) {
      var lw = recording.lampWakes[i];
      notes.push({ freq: [CONFIG.SCALE.LAMP1, CONFIG.SCALE.LAMP2, CONFIG.SCALE.LAMP3][lw.lampIndex], originalTime: lw.t, lampIndex: lw.lampIndex });
    }
    if (notes.length === 0) return;
    notes.sort(function(a, b) { return a.originalTime - b.originalTime; });
    var firstTime = notes[0].originalTime; var lastTime = notes[notes.length - 1].originalTime;
    var totalSpan = lastTime - firstTime;
    var targetSpan = Math.min(totalSpan, CONFIG.SONG_MAX_DURATION - CONFIG.SONG_MIN_GAP * (notes.length - 1));
    var scale = totalSpan > 0 ? targetSpan / totalSpan : 1;
    for (var i = 0; i < notes.length; i++) {
      var delay = (notes[i].originalTime - firstTime) * scale;
      if (i > 0) { var prevDelay = (notes[i-1].originalTime - firstTime) * scale; delay = Math.max(delay, prevDelay + CONFIG.SONG_MIN_GAP); }
      audio.playSongNote(notes[i].freq, delay, notes[i].lampIndex);
    }
    var pulses = recording.pulses.slice().sort(function(a, b) { return b.strength - a.strength; });
    for (var i = 0; i < Math.min(CONFIG.SONG_MAX_PULSES, pulses.length); i++) {
      var p = pulses[i]; var delay = (p.t - firstTime) * scale;
      audio.playSongPulse(p.strength, delay);
    }
  }

  document.addEventListener('visibilitychange', function () { if (document.hidden) paused = true; else { paused = false; last = performance.now(); audio.resume(); } });

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 120); });

  resize(); swarm.init(); lamps.init(); wallPictures.init(); onboarding.reset(); recording.reset(); audio.init(); requestAnimationFrame(loop);

})();
