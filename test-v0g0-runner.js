var fs = require('fs');
var vm = require('vm');
var path = require('path');

function makeMockCtx() {
  var grad = { addColorStop: function () {} };
  return {
    fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter',
    font: '10px sans-serif', textAlign: 'start', globalCompositeOperation: 'source-over', globalAlpha: 1,
    clearRect: function () {}, fillRect: function () {}, strokeRect: function () {}, beginPath: function () {},
    closePath: function () {}, moveTo: function () {}, lineTo: function () {}, arc: function () {}, ellipse: function () {},
    quadraticCurveTo: function () {}, fill: function () {}, stroke: function () {}, clip: function () {},
    save: function () {}, restore: function () {}, translate: function () {}, rotate: function () {}, scale: function () {},
    setTransform: function () {}, drawImage: function () {}, fillText: function () {}, measureText: function () { return { width: 10 }; },
    createLinearGradient: function () { return grad; }, createRadialGradient: function () { return grad; },
    createPattern: function () { return { _pattern: true }; }, createImageData: function (w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; },
    getImageData: function (x, y, w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; }, putImageData: function () {}, roundRect: function () {}
  };
}
function makeEventTarget(obj) {
  var listeners = {};
  obj.addEventListener = function (type, fn) { if (!listeners[type]) listeners[type] = []; listeners[type].push(fn); };
  obj.removeEventListener = function (type, fn) { if (!listeners[type]) return; listeners[type] = listeners[type].filter(function (f) { return f !== fn; }); };
  obj.dispatchEvent = function (type, evt) {
    var list = listeners[type] || [];
    evt = evt || {};
    if (!evt.type) evt.type = type;
    if (!evt.preventDefault) evt.preventDefault = function () { evt.defaultPrevented = true; };
    for (var i = 0; i < list.length; i++) list[i](evt);
    return !evt.defaultPrevented;
  };
  obj._listeners = listeners;
  return obj;
}
function makeMockCanvas() {
  var ctx = makeMockCtx();
  return makeEventTarget({ width: 1080, height: 1440, style: {}, setPointerCapture: function () {}, releasePointerCapture: function () {}, getContext: function () { return ctx; }, toDataURL: function () { return 'data:image/png;base64,iVBORw0KGgo='; } });
}

function runFor(file) {
  var storageMap = {};
  var mockStorage = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(storageMap, k) ? storageMap[k] : null; }, setItem: function (k, v) { storageMap[k] = String(v); }, removeItem: function (k) { delete storageMap[k]; }, clear: function () { storageMap = {}; } };
  var gameCanvas = makeMockCanvas();
  var debugOverlayEl = { style: {}, textContent: '' };
  var vibrateCalls = [];
  var winListeners = {};
  var windowObj = makeEventTarget({
    innerWidth: 800, innerHeight: 600, devicePixelRatio: 1,
    performance: { now: function () { return Date.now(); } },
    localStorage: mockStorage,
    Capacitor: { isNativePlatform: false, Plugins: { Filesystem: { writeFile: function () { return Promise.resolve({ uri: 'file:///test.png' }); }, Directory: { Cache: 'CACHE' }, Encoding: { UTF8: 'UTF8' } }, Share: { share: function () { return Promise.resolve(); } } } },
    navigator: { vibrate: function (p) { vibrateCalls.push(p); return true; } },
    requestAnimationFrame: function () { return 0; }, cancelAnimationFrame: function () {},
    location: { search: '' }
  });
  windowObj.addEventListener = function (type, fn) { (winListeners[type] || (winListeners[type] = [])).push(fn); };
  windowObj.removeEventListener = function (type, fn) { if (winListeners[type]) winListeners[type] = winListeners[type].filter(function (f) { return f !== fn; }); };
  windowObj.dispatchEvent = function (type, evt) { var list = winListeners[type] || []; evt = evt || {}; if (!evt.type) evt.type = type; if (!evt.preventDefault) evt.preventDefault = function () { evt.defaultPrevented = true; }; for (var i = 0; i < list.length; i++) list[i](evt); return !evt.defaultPrevented; };

  var mockDocument = makeEventTarget({
    body: { style: {}, appendChild: function () {}, removeChild: function () {} },
    title: '', hidden: false,
    createElement: function (tag) { if (tag === 'canvas') return makeMockCanvas(); return { style: {}, click: function () {}, download: '', href: '', src: '', onclick: null }; },
    getElementById: function (id) { if (id === 'game') return gameCanvas; if (id === 'debugOverlay') return debugOverlayEl; return { style: {}, textContent: '' }; }
  });

  var sandbox = {
    console: console,
    setTimeout: setTimeout, clearTimeout: clearTimeout, setInterval: setInterval, clearInterval: clearInterval,
    performance: windowObj.performance,
    Date: Date, Math: Math, JSON: JSON, Promise: Promise,
    Array: Array, Object: Object, Number: Number, String: String, Boolean: Boolean, RegExp: RegExp, Error: Error, TypeError: TypeError, ReferenceError: ReferenceError,
    parseInt: parseInt, parseFloat: parseFloat, isFinite: isFinite, isNaN: isNaN,
    Uint8ClampedArray: Uint8ClampedArray, Float32Array: Float32Array,
    localStorage: mockStorage,
    navigator: windowObj.navigator,
    requestAnimationFrame: windowObj.requestAnimationFrame,
    cancelAnimationFrame: windowObj.cancelAnimationFrame,
    AudioContext: function () {
      return { state: 'running', currentTime: 0, sampleRate: 44100, destination: {}, resume: function () {},
        createGain: function () { return { connect: function () {}, gain: { value: 0, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, exponentialRampToValueAtTime: function () {} } }; },
        createOscillator: function () { return { connect: function () {}, start: function () {}, stop: function () {}, type: '', frequency: { value: 0, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, exponentialRampToValueAtTime: function () {} } }; },
        createBuffer: function () { return { getChannelData: function () { return new Float32Array(100); } }; },
        createBufferSource: function () { return { buffer: null, connect: function () {}, start: function () {}, stop: function () {} }; },
        createBiquadFilter: function () { return { connect: function () {}, type: '', frequency: { value: 0 }, Q: { value: 0 } }; }
      };
    },
    Image: function () { this.src = ''; this.onload = null; this.complete = true; this.naturalWidth = 100; this.naturalHeight = 100; },
  };
  sandbox.window = windowObj;
  sandbox.document = mockDocument;
  sandbox.globalThis = sandbox;
  sandbox.self = windowObj;
  sandbox.global = sandbox;
  sandbox.webkitAudioContext = sandbox.AudioContext;
  sandbox.Capacitor = windowObj.Capacitor;

  var html = fs.readFileSync(file, 'utf8');
  var match = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!match) throw new Error('no script in ' + file);
  var scriptBody = match[1].replace('boot();', "boot();\n  global.__booted=true; global.CONFIG=CONFIG; global.Engine=Engine; global.GameState=GameState; global.Input=Input; global.Worm=Worm; global.Resonance=Resonance; global.DiscoveryManager=DiscoveryManager; global.EndingManager=EndingManager; global.SaveManager=SaveManager; global.MetaProgress=MetaProgress; global.NightArtwork=NightArtwork; global.ShareManager=ShareManager; global.NewNightManager=NewNightManager; global.Moths=Moths; global.BalconyLanterns=BalconyLanterns; global.CourtyardFountain=CourtyardFountain; global.triggerHaptic=triggerHaptic; global.Audio=Audio; global.World=World; global.Camera=Camera; global.Renderer=Renderer; global.MetalCan=MetalCan; global.InteractiveWindow=InteractiveWindow; global.Bell=Bell; global.HiddenSymbol=HiddenSymbol; global.WaterChannel=WaterChannel; global.ListeningWall=ListeningWall; global.EnvironmentalMemory=EnvironmentalMemory; global.PassageGlyphs=PassageGlyphs; global.DustMotes=DustMotes; global.Sparks=Sparks; global.WallMurals=WallMurals; global.PassageGate=PassageGate; global.DawnAltar=DawnAltar; global.gameCanvas=document.getElementById('game');");
  vm.runInNewContext(scriptBody, sandbox, { filename: file, timeout: 10000 });
  if (!sandbox.__booted) throw new Error('boot did not complete for ' + file);
  var harness = fs.readFileSync(path.join(__dirname, 'test-v0g0.js'), 'utf8');
  vm.runInNewContext(harness, sandbox, { filename: 'test-v0g0.js', timeout: 10000 });
  return sandbox.__v0g0Results;
}

function printResult(label, r) {
  console.log('\n=== ' + label + ' ===');
  console.log('Passed:', r.passed, 'Failed:', r.failed, 'Total:', r.total);
  if (r.failed > 0) {
    r.results.filter(function (x) { return !x.pass; }).forEach(function (x) { console.log(' - FAIL:', x.name, x.detail || ''); });
  }
}

var ok = true;
try {
  var r1 = runFor(path.join(__dirname, 'index.html'));
  printResult('index.html', r1);
  if (r1.failed > 0) ok = false;
} catch (e) {
  console.error('index.html RUN ERROR', e && e.stack || e);
  ok = false;
}
try {
  var r2 = runFor(path.join(__dirname, 'www/index.html'));
  printResult('www/index.html', r2);
  if (r2.failed > 0) ok = false;
} catch (e) {
  console.error('www/index.html RUN ERROR', e && e.stack || e);
  ok = false;
}
process.exit(ok ? 0 : 1);
