const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadGame() {
  const storageMap = {};
  const mockStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(storageMap, k) ? storageMap[k] : null),
    setItem: (k, v) => { storageMap[k] = String(v); },
    removeItem: (k) => { delete storageMap[k]; },
    clear: () => { Object.keys(storageMap).forEach((k) => delete storageMap[k]); }
  };

  function makeMockCtx() {
    const grad = { addColorStop() {} };
    return {
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      globalAlpha: 1,
      font: '10px sans-serif',
      textAlign: 'start',
      globalCompositeOperation: 'source-over',
      clearRect() {},
      fillRect() {},
      strokeRect() {},
      beginPath() {},
      closePath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      ellipse() {},
      rect() {},
      roundRect() {},
      quadraticCurveTo() {},
      saveDepth: 0,
      fill() {},
      stroke() {},
      save() { this.saveDepth++; },
      restore() { this.saveDepth--; },
      translate() {},
      rotate() {},
      scale() {},
      setTransform() {},
      drawImage() {},
      fillText() {},
      clip() {},
      measureText(str) { return { width: (str || '').length * 8 }; },
      createImageData(w, h) { return { data: new Uint8ClampedArray((w || 1) * (h || 1) * 4) }; },
      putImageData() {},
      createPattern() { return {}; },
      createLinearGradient() { return grad; },
      createRadialGradient() { return grad; }
    };
  }

  function makeMockCanvas() {
    const ctx = makeMockCtx();
    return {
      width: 1080,
      height: 1440,
      style: {},
      addEventListener() {},
      setPointerCapture() {},
      releasePointerCapture() {},
      getContext: () => ctx,
      toDataURL: () => 'data:image/png;base64,'
    };
  }

  const gameCanvas = makeMockCanvas();
  const mockWindow = {
    innerWidth: 1280,
    innerHeight: 720,
    devicePixelRatio: 1,
    addEventListener() {},
    performance: { now: () => Date.now() },
    localStorage: mockStorage,
    Capacitor: { isNativePlatform: false, Plugins: {} },
    navigator: { vibrate() {} },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    location: { search: '' }
  };
  const mockDocument = {
    body: { style: {}, dataset: {}, appendChild() {}, removeChild() {} },
    title: '',
    hidden: false,
    addEventListener() {},
    createElement: (tag) => (tag === 'canvas' ? makeMockCanvas() : { style: {}, click() {} }),
    getElementById: (id) => (id === 'game' ? gameCanvas : { style: {}, textContent: '' })
  };
  mockWindow.document = mockDocument;

  global.window = mockWindow;
  global.document = mockDocument;
  global.performance = mockWindow.performance;
  global.localStorage = mockStorage;
  global.Capacitor = mockWindow.Capacitor;
  global.requestAnimationFrame = mockWindow.requestAnimationFrame;
  global.cancelAnimationFrame = mockWindow.cancelAnimationFrame;
  global.AudioContext = function() {
    return {
      state: 'running',
      currentTime: 0,
      sampleRate: 44100,
      destination: {},
      resume() {},
      createGain() { return { connect() {}, gain: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} } }; },
      createOscillator() { return { connect() {}, start() {}, stop() {}, type: '', frequency: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} } }; },
      createBuffer() { return { getChannelData() { return new Float32Array(100); } }; },
      createBufferSource() { return { buffer: null, connect() {}, start() {}, stop() {} }; },
      createBiquadFilter() { return { type: '', frequency: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, Q: { value: 0 } }; }
    };
  };
  global.webkitAudioContext = global.AudioContext;

  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'script block exists in index.html');

  globalThis.__DHAW_EXPORTS = null;
  const body = match[1].replace(
    'boot();',
    'boot();\nglobalThis.__DHAW_EXPORTS = { WaterShaderPhysics, WaterChannel, GameState, Renderer, Camera, FountainJets, CONFIG };'
  );
  const fn = new Function(body);
  fn();
  return globalThis.__DHAW_EXPORTS;
}

test('WaterShaderPhysics.computeFresnel increases at grazing viewing angles and decreases with roughness', () => {
  const g = loadGame();
  const P = g.WaterShaderPhysics;
  const surf = { x: 0, y: 0, z: 0 };
  const steepFresnel = P.computeFresnel({ x: 0, y: 10, z: 0.1 }, surf, 0.1);
  const grazingFresnel = P.computeFresnel({ x: 0, y: 1.0, z: 12.0 }, surf, 0.1);
  const roughFresnel = P.computeFresnel({ x: 0, y: 1.0, z: 12.0 }, surf, 0.75);

  assert.ok(grazingFresnel > steepFresnel, 'Grazing angle must reflect much stronger than steep overhead angle');
  assert.ok(grazingFresnel > roughFresnel, 'Smooth water must reflect stronger than rough wet cobblestone');
  assert.ok(steepFresnel >= 0.04 && grazingFresnel <= 0.96, 'Fresnel stays cleanly clamped');
});

test('WaterShaderPhysics wave dispersion and canal wall bounce reflection work deterministically', () => {
  const g = loadGame();
  const P = g.WaterShaderPhysics;
  const r = P.createRipple(0.1, 0, { radius: 0.08, maxRadius: 3.5, maxLife: 2.5, intensity: 0.9, kind: 'pulse' });

  const initialAmp = r.amplitude;
  P.stepRipple(r, 0.05);
  const speedEarly = r.radius - 0.08;
  assert.ok(speedEarly > 0, 'Ripple radius expands');
  assert.ok(r.amplitude < initialAmp, 'Amplitude damps over time');

  // Step until ripple touches east canal wall (halfWidth = 0.3)
  let bounces = [];
  for (let i = 0; i < 10; i++) {
    P.stepRipple(r, 0.04);
    const b = P.computeWallBounceRipples(r, 0.3);
    if (b.length > 0) bounces = bounces.concat(b);
  }
  assert.ok(bounces.length >= 1, 'Canal wall bounce generates reflected ghost ripple(s)');
  assert.equal(bounces[0].isReflected, true, 'Reflected ripple is flagged');
  assert.ok(bounces[0].intensity < initialAmp, 'Wall absorption attenuates reflected intensity');
  assert.ok(Math.abs(bounces[0].x) > 0.3, 'Reflected source mirrors across canal bank');
});

test('WaterShaderPhysics.computeReflectionShader reacts to nearby lights, ripples, and pulses', () => {
  const g = loadGame();
  const P = g.WaterShaderPhysics;
  const ripple = P.createRipple(0, 0, { radius: 0.6, intensity: 0.95, kind: 'pulse' });

  const dark = P.computeReflectionShader({
    camPos: { x: 1, y: 3.75, z: 6.9 },
    surfPos: { x: 0, y: 0, z: 0 },
    reveal: 0.8,
    ripples: [],
    lights: [],
    time: 1.0,
    roughness: 0.12,
    pulseBoost: 0
  });

  const litWithWave = P.computeReflectionShader({
    camPos: { x: 1, y: 3.75, z: 6.9 },
    surfPos: { x: 0, y: 0, z: 0.62 },
    reveal: 0.8,
    ripples: [ripple],
    lights: [{ x: 0.2, z: 0.6, radius: 6.0, intensity: 1.0, warm: true }],
    time: 1.0,
    roughness: 0.12,
    pulseBoost: 0.9
  });

  assert.ok(litWithWave.specularIntensity > dark.specularIntensity, 'Lights and wave slope boost specular reflection intensity');
  assert.ok(litWithWave.causticIntensity > dark.causticIntensity, 'Ripples and pulse boost caustic intensity');
  assert.ok(litWithWave.warmRatio > dark.warmRatio, 'Warm lantern/worm light shifts warmRatio upward');
  assert.ok(litWithWave.slopeMag > dark.slopeMag, 'Active ripple increases wave slope magnitude');
});

test('WaterChannel spawns multi-harmonic pulse ripples and wall bounces without errors during render', () => {
  const g = loadGame();
  g.WaterChannel.reset();
  g.WaterChannel.addPulseRipple(0, 0, 1.0);
  assert.equal(g.WaterChannel.ripples.length, 2, 'Pulse spawns primary crest plus trailing capillary harmonic');

  for (let i = 0; i < 6; i++) g.WaterChannel.update(0.05);
  assert.ok(g.WaterChannel.ripples.length >= 2, 'Updates cleanly including wall bounces');

  const ctx = g.GameState.renderer.ctx;
  assert.doesNotThrow(() => {
    g.WaterChannel.render(ctx, g.GameState.renderer);
  }, 'WaterChannel.render with clipped alley ripples runs cleanly');
  assert.equal(ctx.saveDepth, 0, 'WaterChannel.render keeps canvas save/restore stack balanced');

  assert.doesNotThrow(() => {
    g.GameState.renderer.render(0.016, g.GameState);
  }, 'Full renderer pass with water shaders and ripples runs cleanly');
  assert.equal(ctx.saveDepth, 0, 'Full Renderer.render keeps canvas save/restore stack balanced');
});
