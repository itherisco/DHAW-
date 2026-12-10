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
    'boot();\nglobalThis.__DHAW_EXPORTS = { World, Worm, GameState, Renderer, Camera, NewNightManager, fullReset, onWormPulse, MedinaBraziers, FountainJets, PassageGlyphs, MedinaPuzzles, DiscoveryManager, Bell, InteractiveWindow, LivingBricks, DoorKnockers, TouchSettings };'
  );
  const fn = new Function(body);
  fn();
  return globalThis.__DHAW_EXPORTS;
}

test('MedinaPuzzles initializes with 4 mechanisms and energy conduits', () => {
  const g = loadGame();
  assert.ok(g.MedinaPuzzles, 'MedinaPuzzles exists');
  assert.ok(g.MedinaPuzzles.puzzles.aqueduct, 'aqueduct puzzle exists');
  assert.ok(g.MedinaPuzzles.puzzles.sabatBeam, 'sabatBeam puzzle exists');
  assert.ok(g.MedinaPuzzles.puzzles.atelier, 'atelier puzzle exists');
  assert.ok(g.MedinaPuzzles.puzzles.astrolabe, 'astrolabe puzzle exists');
  assert.ok(g.MedinaPuzzles.conduits.length >= 4, 'conduits initialized');
  assert.equal(g.MedinaPuzzles.puzzles.aqueduct.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.sabatBeam.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.atelier.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.astrolabe.unlocked, false);
});

test('Keystone Aqueduct: 3 keystones unseal the Sunken Sabil Grotto and update collision bounds', () => {
  const g = loadGame();
  const aq = g.MedinaPuzzles.puzzles.aqueduct;

  // Before unsealing, boundary in building at (x = 3.3..7.3, z = -20..-15) blocks entrance
  const testPos = { x: 4.5, y: 0.2, z: -17.5 };
  const collidedBefore = g.World.resolveCollision({ x: testPos.x, y: testPos.y, z: testPos.z }, 0.2);
  assert.ok(collidedBefore.x !== 4.5 || collidedBefore.z !== -17.5, 'Wall must block entry before puzzle is solved');

  // Trigger 3 keystones in the upper alley
  g.MedinaPuzzles.onKeystoneTriggered('paver_test_1', { x: 3.2, z: -22.0 });
  g.MedinaPuzzles.onKeystoneTriggered('paver_test_2', { x: 3.4, z: -19.5 });
  assert.equal(aq.unlocked, false, 'Still locked at 2 keystones');
  assert.equal(aq.keystonesAwakened, 2);

  g.MedinaPuzzles.onKeystoneTriggered('paver_test_3', { x: 3.3, z: -18.0 });
  assert.equal(aq.unlocked, true, 'Unlocked at 3 keystones');

  // Step simulation forward
  for (let s = 0; s < 25; s++) g.MedinaPuzzles.update(0.1);
  assert.ok(aq.sluiceOpen > 0.8, 'Sluice gate opens');
  assert.ok(aq.waterFlow > 0.8, 'Water cascades');
  assert.ok(aq.grottoRevealed > 0.8, 'Grotto revealed');

  // Player worm can now freely explore inside the Grotto
  const freeInside = g.World.resolveCollision({ x: 4.5, y: 0.2, z: -17.5 }, 0.2);
  assert.equal(freeInside.x, 4.5, 'Player should be allowed inside the Grotto once unlocked');
  assert.equal(freeInside.z, -17.5, 'Player z position preserved inside Grotto');

  // Check discovery record
  const ev = g.DiscoveryManager.events.find(e => e.type === 'puzzle_aqueduct_unsealed');
  assert.ok(ev, 'Discovery recorded for puzzle_aqueduct_unsealed');
  assert.equal(ev.category, 'awakening');
});

test('Andalusian Chime Lock: resonant bells trigger Sabat beam and floor mandala', () => {
  const g = loadGame();
  const sb = g.MedinaPuzzles.puzzles.sabatBeam;
  assert.equal(sb.unlocked, false);

  // Ring 2 distinct bells
  g.MedinaPuzzles.onBellChime('bell_south_e', 523.25);
  g.MedinaPuzzles.onBellChime('bell_mid_e', 587.33);
  assert.equal(sb.unlocked, true, 'Chime lock unsealed with 2 resonant bells');

  // Step simulation
  for (let s = 0; s < 25; s++) g.MedinaPuzzles.update(0.1);
  assert.ok(sb.lanternY < 3.0, 'Lantern drops down on chain');
  assert.ok(sb.beamIntensity > 0.7, 'Volumetric beam illuminates');
  assert.ok(sb.mandalaGlow > 0.7, 'Floor mandala glows');

  const ev = g.DiscoveryManager.events.find(e => e.type === 'puzzle_sabat_beam_aligned');
  assert.ok(ev, 'Celebration discovery recorded for sabat beam');
  assert.equal(ev.category, 'celebration');
});

test('Mirrored Mashrabiya Lens: window reflection and door knocker unseal Alchemist Atelier', () => {
  const g = loadGame();
  const at = g.MedinaPuzzles.puzzles.atelier;

  // Before unsealing, west wall blocks entry into atelier at (-4.5, 0.5)
  const collidedBefore = g.World.resolveCollision({ x: -4.5, y: 0.2, z: 0.5 }, 0.2);
  assert.notEqual(collidedBefore.x, -4.5, 'Wall must block entry before atelier is unlocked');

  // Trigger window reflection and door knocker
  g.MedinaPuzzles.triggerReflectionCharge('window', 0.9);
  assert.equal(at.unlocked, false, 'Needs both window and knocker');

  g.MedinaPuzzles.triggerReflectionCharge('knocker', 0.9);
  assert.equal(at.unlocked, true, 'Atelier unsealed when both are charged');

  // Step simulation
  for (let s = 0; s < 25; s++) g.MedinaPuzzles.update(0.1);
  assert.ok(at.doorSlide > 0.8, 'Cedar double doors slide open');
  assert.ok(at.interiorGlow > 0.8, 'Interior alchemical glow illuminates');

  // Player worm can now freely explore inside the Atelier
  const freeInside = g.World.resolveCollision({ x: -4.5, y: 0.2, z: 0.5 }, 0.2);
  assert.equal(freeInside.x, -4.5, 'Player should be allowed inside the Atelier once unlocked');

  const ev = g.DiscoveryManager.events.find(e => e.type === 'puzzle_atelier_unlocked');
  assert.ok(ev, 'Unraveling discovery recorded for atelier');
  assert.equal(ev.category, 'unraveling');
});

test('Shadirwan Astrolabe: cardinal nodes elevate Sunken Stone Bridge across courtyard basin', () => {
  const g = loadGame();
  const as = g.MedinaPuzzles.puzzles.astrolabe;
  assert.equal(as.unlocked, false);

  // Trigger cardinal nodes
  g.MedinaPuzzles.onAstrolabeNodeTriggered('north');
  assert.equal(as.unlocked, false);

  g.MedinaPuzzles.onAstrolabeNodeTriggered('south');
  assert.equal(as.unlocked, true, 'Astrolabe unlocks when 2 cardinal nodes activated');

  // Step simulation
  for (let s = 0; s < 25; s++) g.MedinaPuzzles.update(0.1);
  assert.ok(as.bridgeRise > 0.8, 'Bridge steps rise out of water');
  for (let st = 0; st < as.steps.length; st++) {
    assert.ok(as.steps[st].lift > 0.15, 'Steps elevated above water');
  }

  const ev = g.DiscoveryManager.events.find(e => e.type === 'puzzle_astrolabe_raised');
  assert.ok(ev, 'Awakening discovery recorded for astrolabe bridge');
});

test('fullReset and NewNightManager cleanly reset all 4 puzzle states', () => {
  const g = loadGame();

  // Unlock all puzzles
  g.MedinaPuzzles.unlockAqueduct();
  g.MedinaPuzzles.unlockSabatBeam();
  g.MedinaPuzzles.unlockAtelier();
  g.MedinaPuzzles.unlockAstrolabe();
  assert.equal(g.MedinaPuzzles.puzzles.aqueduct.unlocked, true);
  assert.equal(g.MedinaPuzzles.puzzles.sabatBeam.unlocked, true);
  assert.equal(g.MedinaPuzzles.puzzles.atelier.unlocked, true);
  assert.equal(g.MedinaPuzzles.puzzles.astrolabe.unlocked, true);

  // fullReset
  g.fullReset();
  assert.equal(g.MedinaPuzzles.puzzles.aqueduct.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.sabatBeam.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.atelier.unlocked, false);
  assert.equal(g.MedinaPuzzles.puzzles.astrolabe.unlocked, false);

  // Unlock and test startNewNight
  g.MedinaPuzzles.unlockAqueduct();
  assert.equal(g.MedinaPuzzles.puzzles.aqueduct.unlocked, true);
  g.NewNightManager.startNewNight();
  assert.equal(g.MedinaPuzzles.puzzles.aqueduct.unlocked, false);
});

test('Discovery Banner and unlockedCount update when wonders/mysteries are unlocked', () => {
  const g = loadGame();
  assert.equal(g.MedinaPuzzles.unlockedCount(), 0);
  assert.equal(g.MedinaPuzzles.bannerTimer, 0);

  g.MedinaPuzzles.unlockAqueduct();
  assert.equal(g.MedinaPuzzles.unlockedCount(), 1);
  assert.equal(g.MedinaPuzzles.bannerText, '✦ The Sunken Sabil Grotto Awakens ✦');
  assert.ok(g.MedinaPuzzles.bannerTimer > 3.0);
  assert.ok(g.MedinaPuzzles.bannerAlpha > 0.5);

  g.MedinaPuzzles.unlockSabatBeam();
  assert.equal(g.MedinaPuzzles.unlockedCount(), 2);
  assert.equal(g.MedinaPuzzles.bannerText, '✦ The Sabat Light Beam Descends ✦');

  g.MedinaPuzzles.unlockAtelier();
  assert.equal(g.MedinaPuzzles.unlockedCount(), 3);
  assert.equal(g.MedinaPuzzles.bannerText, "✦ The Alchemist's Atelier Unseals ✦");

  g.MedinaPuzzles.unlockAstrolabe();
  assert.equal(g.MedinaPuzzles.unlockedCount(), 4);
  assert.equal(g.MedinaPuzzles.bannerText, '✦ The Shadirwan Astrolabe Rises ✦');

  // Step forward and verify banner countdown
  for (let s = 0; s < 50; s++) g.MedinaPuzzles.update(0.1);
  assert.equal(g.MedinaPuzzles.bannerTimer, 0);
  assert.equal(g.MedinaPuzzles.bannerAlpha, 0);
});

test('TouchSettings adjusts drag agility and hold-to-pulse delay with clamping', () => {
  const g = loadGame();
  assert.ok(g.TouchSettings, 'TouchSettings exists');
  const initialDrag = g.TouchSettings.dragMultiplier;
  const initialHold = g.TouchSettings.holdPulseDelay;

  g.TouchSettings.adjustDrag(0.1);
  assert.equal(g.TouchSettings.dragMultiplier, Math.round((initialDrag + 0.1) * 10) / 10);

  g.TouchSettings.adjustDrag(-0.3);
  assert.equal(g.TouchSettings.dragMultiplier, Math.round((initialDrag - 0.2) * 10) / 10);

  g.TouchSettings.adjustHold(0.05);
  assert.equal(g.TouchSettings.holdPulseDelay, Math.round((initialHold + 0.05) * 100) / 100);

  g.TouchSettings.adjustHold(-0.1);
  assert.equal(g.TouchSettings.holdPulseDelay, Math.round((initialHold - 0.05) * 100) / 100);
});

test('Diegetic proximity hints pulse conduits when worm is within 6.8 units of locked mystery', () => {
  const g = loadGame();
  // Place worm near locked Sunken Sabil Grotto at (3.8, -17.5)
  g.Worm.segments[0].pos.x = 3.6;
  g.Worm.segments[0].pos.z = -18.0;

  g.MedinaPuzzles.conduitHintTimer = 2.39;
  g.MedinaPuzzles.update(0.02);

  const conduit = g.MedinaPuzzles.conduits.find(c => c.id === 'conduit_aqueduct_wall');
  assert.ok(conduit.charge > 0.5, 'Conduit should pulse toward trigger when near locked mystery');
  assert.ok(conduit.pulses.length > 0, 'Conduit pulses should propagate along mortar path');
});

