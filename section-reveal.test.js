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
      fill() {},
      stroke() {},
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      scale() {},
      setTransform() {},
      drawImage() {},
      fillText() {},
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
    'boot();\nglobalThis.__DHAW_EXPORTS = { World, Worm, GameState, Renderer, Camera, NewNightManager, fullReset, onWormPulse, MedinaBraziers, FountainJets, PassageGlyphs, MedinaPuzzles };'
  );
  const fn = new Function(body);
  fn();
  return globalThis.__DHAW_EXPORTS;
}

test('only starting sections illuminate at spawn while distant sections remain unrendered', () => {
  const g = loadGame();
  assert.equal(g.World.sections.length, 12);

  // Starting area around z=0..2 and tail (-9.75..0) is illuminated
  assert.ok(g.World.getPointReveal(0, 0) > 0.7, 'origin section should start revealed');
  assert.ok(g.World.getPointReveal(0, -8) > 0.2, 'tail section should start revealed');

  // Distant north alley, courtyard, and hidden chamber remain completely dark & unrendered
  assert.equal(g.World.getPointReveal(0, -26), 0, 'north_end should be unrendered at start');
  assert.equal(g.World.getPointReveal(0, -18), 0, 'alley_upper should be unrendered at start');
  assert.equal(g.World.getPointReveal(0, 38), 0, 'courtyard_basin should be unrendered at start');
  assert.equal(g.World.getPointReveal(0, 62), 0, 'hidden_chamber should be unrendered at start');
  assert.ok(g.World.getVisibleSectionCount() <= 4, 'only local starting sections visible at spawn');

  // Rendering a frame should run cleanly without exceptions
  g.Renderer.render(0.016, g.GameState);
});

test('moving worm light forward illuminates new section while dimming passed sections', () => {
  const g = loadGame();

  // Move worm smoothly to z = -18 (Sunken Well Alley)
  for (let i = 0; i < g.Worm.segments.length; i++) {
    g.Worm.segments[i].pos.x = 0;
    g.Worm.segments[i].pos.z = -18 + i * 0.25;
  }
  g.Camera.eye.z = -11;
  g.Camera.target.z = -21;

  for (let step = 0; step < 30; step++) {
    g.World.update(0.1);
  }

  assert.ok(g.World.getPointReveal(0, -18) > 0.6, 'alley_upper illuminates when light reaches it');
  assert.equal(g.World.getPointReveal(0, 6), 0, 'far behind alley_sabat_s fades back out');
  assert.equal(g.World.getPointReveal(0, 38), 0, 'unreached courtyard remains unrendered');

  g.Renderer.render(0.016, g.GameState);
});

test('moving into courtyard illuminates courtyard basin while darkening far-behind alley', () => {
  const g = loadGame();

  // Move worm into courtyard around z = 36
  for (let i = 0; i < g.Worm.segments.length; i++) {
    g.Worm.segments[i].pos.x = 0;
    g.Worm.segments[i].pos.z = 36 - i * 0.25;
  }
  g.Camera.eye.z = 43;
  g.Camera.target.z = 33;

  for (let step = 0; step < 30; step++) {
    g.World.update(0.1);
  }

  assert.ok(g.World.getPointReveal(0, 37.5) > 0.6, 'courtyard basin illuminates when worm enters');
  assert.equal(g.World.getPointReveal(0, -18), 0, 'passed upper alley returns to darkness');
  assert.equal(g.World.getPointReveal(0, 0), 0, 'origin alley returns to darkness');
  assert.equal(g.World.getPointReveal(0, 62), 0, 'unreached hidden chamber stays unrendered');
});

test('light pulse extends illumination wave ahead into adjacent dark section', () => {
  const g = loadGame();
  assert.equal(g.World.getPointReveal(0, 14), 0, 'alley_symbol starts dark');

  g.Worm.pulseRing = { pos: { x: 0, y: 0.2, z: 6 }, progress: 0.55, strength: 1.0 };
  g.World.update(0.2);

  assert.ok(g.World.getPointReveal(0, 14) > 0.15, 'expanding pulse ring illuminates next section');
});

test('NewNightManager.startNewNight and fullReset snap sections back to starting origin', () => {
  const g = loadGame();

  // First reveal courtyard at z = 36
  for (let i = 0; i < g.Worm.segments.length; i++) {
    g.Worm.segments[i].pos.z = 36 - i * 0.25;
  }
  for (let step = 0; step < 25; step++) g.World.update(0.1);
  assert.ok(g.World.getPointReveal(0, 37.5) > 0.5);

  g.NewNightManager.startNewNight();
  assert.ok(g.World.getPointReveal(0, 0) > 0.7, 'origin revealed after startNewNight');
  assert.equal(g.World.getPointReveal(0, 37.5), 0, 'courtyard unrendered after startNewNight');

  // Repeat and test fullReset
  for (let i = 0; i < g.Worm.segments.length; i++) {
    g.Worm.segments[i].pos.z = 36 - i * 0.25;
  }
  for (let step = 0; step < 25; step++) g.World.update(0.1);
  assert.ok(g.World.getPointReveal(0, 37.5) > 0.5);

  g.fullReset();
  assert.ok(g.World.getPointReveal(0, 0) > 0.7, 'origin revealed after fullReset');
  assert.equal(g.World.getPointReveal(0, 37.5), 0, 'courtyard unrendered after fullReset');
});
