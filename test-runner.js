// ============================================================
// NODE-COMPATIBLE TEST RUNNER FOR DHAW STAGE 4
// ============================================================

(function() {
  'use strict';

  var fs = require('fs');
  var path = require('path');

  var storageMap = {};
  var mockStorage = {
    getItem: function(k) { return Object.prototype.hasOwnProperty.call(storageMap, k) ? storageMap[k] : null; },
    setItem: function(k, v) { storageMap[k] = String(v); },
    removeItem: function(k) { delete storageMap[k]; },
    clear: function() { storageMap = {}; }
  };

  function makeMockCtx() {
    var grad = { addColorStop: function() {} };
    return {
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      font: '10px sans-serif',
      textAlign: 'start',
      globalCompositeOperation: 'source-over',
      globalAlpha: 1,
      clearRect: function() {},
      fillRect: function() {},
      strokeRect: function() {},
      beginPath: function() {},
      closePath: function() {},
      moveTo: function() {},
      lineTo: function() {},
      arc: function() {},
      ellipse: function() {},
      quadraticCurveTo: function() {},
      fill: function() {},
      stroke: function() {},
      clip: function() {},
      save: function() {},
      restore: function() {},
      translate: function() {},
      rotate: function() {},
      scale: function() {},
      setTransform: function() {},
      drawImage: function() {},
      fillText: function() {},
      measureText: function() { return { width: 10 }; },
      createLinearGradient: function() { return grad; },
      createRadialGradient: function() { return grad; },
      createPattern: function() { return { _pattern: true }; },
      createImageData: function(w,h) { return { data: new Uint8ClampedArray(w*h*4), width:w, height:h }; },
      getImageData: function(x,y,w,h) { return { data: new Uint8ClampedArray(w*h*4), width:w, height:h }; },
      putImageData: function() {},
      roundRect: function() {}
    };
  }

  function makeEventTarget(obj) {
    var listeners = {};
    obj.addEventListener = function(type, fn) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(fn);
    };
    obj.removeEventListener = function(type, fn) {
      if (!listeners[type]) return;
      listeners[type] = listeners[type].filter(function(f) { return f !== fn; });
    };
    obj.dispatchEvent = function(type, evt) {
      var list = listeners[type] || [];
      evt = evt || {};
      if (!evt.type) evt.type = type;
      if (!evt.preventDefault) evt.preventDefault = function() { evt.defaultPrevented = true; };
      for (var i = 0; i < list.length; i++) list[i](evt);
      return !evt.defaultPrevented;
    };
    obj._listeners = listeners;
    return obj;
  }

  function makeMockCanvas() {
    var ctx = makeMockCtx();
    var c = {
      width: 1080,
      height: 1440,
      style: {},
      setPointerCapture: function() {},
      releasePointerCapture: function() {},
      getContext: function() { return ctx; },
      toDataURL: function() { return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='; }
    };
    return makeEventTarget(c);
  }

  var gameCanvas = makeMockCanvas();
  var debugOverlayEl = { style: {}, textContent: '' };

  Object.defineProperty(global, 'window', {
    value: {
      innerWidth: 800,
      innerHeight: 600,
      devicePixelRatio: 1,
      addEventListener: function() {},
      performance: { now: function() { return Date.now(); } },
      localStorage: mockStorage,
      Capacitor: {
        isNativePlatform: false,
        Plugins: {
          Filesystem: { writeFile: function() { return Promise.resolve({ uri: 'file:///test.png' }); }, Directory: { Cache: 'CACHE' }, Encoding: { UTF8: 'UTF8' } },
          Share: { share: function() { return Promise.resolve(); } }
        }
      },
      navigator: { vibrate: function() {} },
      requestAnimationFrame: function() { return 0; },
      cancelAnimationFrame: function() {},
      location: { search: '' }
    },
    writable: true,
    configurable: true
  });

  var mockDocument = makeEventTarget({
    body: {
      style: {},
      appendChild: function() {},
      removeChild: function() {}
    },
    title: '',
    hidden: false,
    createElement: function(tag) {
      if (tag === 'canvas') return makeMockCanvas();
      return { style: {}, click: function() {}, download: '', href: '', src: '', onclick: null };
    },
    getElementById: function(id) {
      if (id === 'game') return gameCanvas;
      if (id === 'debugOverlay') return debugOverlayEl;
      return { style: {}, textContent: '' };
    }
  });

  global.window.document = mockDocument;
  // Keep window as an event target for blur/pagehide/resize/visibility tests.
  var _winListeners = {};
  global.window.addEventListener = function(type, fn) { (_winListeners[type] || (_winListeners[type]=[])).push(fn); };
  global.window.removeEventListener = function(type, fn) { if (_winListeners[type]) _winListeners[type] = _winListeners[type].filter(function(f){return f!==fn;}); };
  global.window.dispatchEvent = function(type, evt) { var list=_winListeners[type]||[]; evt=evt||{}; if(!evt.type) evt.type=type; if(!evt.preventDefault) evt.preventDefault=function(){evt.defaultPrevented=true;}; for(var i=0;i<list.length;i++) list[i](evt); return !evt.defaultPrevented; };
  global.document = mockDocument;
  global.performance = global.window.performance;
  global.localStorage = mockStorage;
  global.Capacitor = global.window.Capacitor;
  global.requestAnimationFrame = global.window.requestAnimationFrame;
  global.cancelAnimationFrame = global.window.cancelAnimationFrame;
  global.AudioContext = function() {
    return {
      state: 'running',
      currentTime: 0,
      sampleRate: 44100,
      destination: {},
      resume: function() {},
      createGain: function() {
        return { connect: function() {}, gain: { value: 0, setValueAtTime: function() {}, linearRampToValueAtTime: function() {}, exponentialRampToValueAtTime: function() {} } };
      },
      createOscillator: function() {
        return { connect: function() {}, start: function() {}, stop: function() {}, type: '', frequency: { value: 0, setValueAtTime: function() {}, linearRampToValueAtTime: function() {}, exponentialRampToValueAtTime: function() {} } };
      },
      createBuffer: function() { return { getChannelData: function() { return new Float32Array(100); } }; },
      createBufferSource: function() { return { buffer: null, connect: function() {}, start: function() {}, stop: function() {} }; },
      createBiquadFilter: function() { return { type: '', frequency: { value: 0, setValueAtTime: function() {}, linearRampToValueAtTime: function() {}, exponentialRampToValueAtTime: function() {} }, Q: { value: 0 } }; }
    };
  };
  global.webkitAudioContext = global.AudioContext;

  // Load and execute the game script from index.html, exposing internal systems for test-harness
  var html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  var match = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!match) {
    console.error('[ERROR] Could not locate <script> in index.html');
    process.exit(1);
  }
  var scriptBody = match[1].replace(
    'boot();',
    'boot();\n  global.CONFIG = CONFIG; global.Engine = Engine; global.createRNG = createRNG; global.DiscoveryManager = DiscoveryManager; global.EndingManager = EndingManager; global.NightArtwork = NightArtwork; global.SaveManager = SaveManager; global.NewNightManager = NewNightManager; global.ShareManager = ShareManager; global.Moths = Moths; global.NightBlooms = NightBlooms; global.WallPlants = WallPlants; global.MetalCan = MetalCan; global.InteractiveWindow = InteractiveWindow; global.Bell = Bell; global.HiddenSymbol = HiddenSymbol; global.CourtyardFountain = CourtyardFountain; global.ListeningWall = ListeningWall; global.GameState = GameState; global.Camera = Camera; global.Renderer = Renderer; global.Worm = Worm; global.Input = Input; global.Resonance = Resonance; global.WaterChannel = WaterChannel; global.PassageGlyphs = PassageGlyphs; global.Sparks = Sparks; global.World = World; global.onWormPulse = onWormPulse; global.onResonanceEvent = onResonanceEvent; global.triggerHaptic = triggerHaptic; global.Audio = Audio; global.MetaProgress = MetaProgress; global.Objects = Objects; global.BalconyLanterns = BalconyLanterns; global.WallMurals = WallMurals; global.DustMotes = DustMotes; global.gameCanvas = document.getElementById(\'game\');'
  );

  eval(scriptBody);

  global.runDhawTests = null;
  var harnessSource = fs.readFileSync(path.join(__dirname, 'test-harness.js'), 'utf8');
  eval(harnessSource);

  setTimeout(function() {
    if (typeof global.runDhawTests === 'function') {
      var summary = global.runDhawTests();
      console.log('\n[TEST SUMMARY] Passed:', summary.passed, 'Failed:', summary.failed, 'Total:', summary.total);
      process.exit(summary.failed > 0 ? 1 : 0);
    } else {
      console.error('[ERROR] runDhawTests not found');
      process.exit(1);
    }
  }, 50);
})();