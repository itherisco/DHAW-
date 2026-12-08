// ============================================================
// NODE-COMPATIBLE TEST RUNNER FOR DHAW STAGE 4
// ============================================================

(function() {
  'use strict';

  // Mock browser globals using Object.defineProperty for read-only properties
  Object.defineProperty(global, 'window', {
    value: {
      addEventListener: function() {},
      document: { 
        createElement: function() { return { style: {} }; }, 
        getElementById: function() { return { style: {}, textContent: '' }; } 
      },
      performance: { now: function() { return Date.now(); } },
      localStorage: { getItem: function() { return null; }, setItem: function(){}, removeItem: function(){} },
      Capacitor: { 
        isNativePlatform: false, 
        Plugins: { 
          Filesystem: { writeFile: function() { return Promise.resolve({ uri: 'file:///test.png' }); }, Directory: { Cache: 'CACHE' }, Encoding: { UTF8: 'UTF8' } }, 
          Share: { share: function() { return Promise.resolve(); } } 
        } 
      },
      navigator: { vibrate: function(){} },
      requestAnimationFrame: function(cb) { return setTimeout(cb, 16); },
      cancelAnimationFrame: function(id) { clearTimeout(id); },
      location: { search: '' }
    },
    writable: true,
    configurable: true
  });
  global.document = global.window.document;
  global.performance = global.window.performance;
  global.localStorage = global.window.localStorage;
  global.Capacitor = global.window.Capacitor;
  global.requestAnimationFrame = global.window.requestAnimationFrame;
  global.cancelAnimationFrame = global.window.cancelAnimationFrame;
  global.AudioContext = function() { return { 
    createGain: function() { return { gain: { value: 0, setValueAtTime: function(){}, linearRampToValueAtTime: function(){}, exponentialRampToValueAtTime: function(){} } }; }, 
    createOscillator: function() { return { type: '', frequency: { value: 0, setValueAtTime: function(){}, linearRampToValueAtTime: function(){}, exponentialRampToValueAtTime: function(){} } }; }, 
    createBuffer: function() { return { getChannelData: function() { return new Float32Array(100); } }; }, 
    createBufferSource: function() { return { buffer: null, connect: function(){}, start: function(){}, stop: function(){} }; }, 
    createBiquadFilter: function() { return { type: '', frequency: { value: 0, setValueAtTime: function(){}, linearRampToValueAtTime: function(){}, exponentialRampToValueAtTime: function(){} }, Q: { value: 0 } }; }, 
    destination: {}, sampleRate: 44100 
  }; };
  global.webkitAudioContext = global.AudioContext;

  global.Resonance = { register: function(){}, process: function(){}, events: [], connections: {} };
  global.CONFIG = {};
  global.Vec3 = { create: function(){return {x:0,y:0,z:0};}, copy: function(){}, set: function(){}, add: function(){}, sub: function(){}, scale: function(){}, lerp: function(){}, length: function(){return 0;}, normalize: function(){}, dot: function(){return 0;}, cross: function(){}, transformMat4: function(){} };
  global.Mat4 = { create: function(){return new Float32Array(16);}, identity: function(){}, perspective: function(){}, lookAt: function(){}, translate: function(){}, multiply: function(){}, invert: function(){} };
  global.Vec3 = { create: function(){return {x:0,y:0,z:0};} };

  // Export runDhawTests to global
  global.runDhawTests = null;

  const fs = require('fs');
  const s = fs.readFileSync('/home/bss/dhaw/test-harness.js', 'utf8');
  eval(s);

  setTimeout(function() {
    if (typeof global.runDhawTests === 'function') {
      var summary = global.runDhawTests();
      console.log('\n[TEST SUMMARY] Passed:', summary.passed, 'Failed:', summary.failed, 'Total:', summary.total);
      process.exit(summary.failed > 0 ? 1 : 0);
    } else {
      console.error('[ERROR] runDhawTests not found');
      process.exit(1);
    }
  }, 1000);
})();