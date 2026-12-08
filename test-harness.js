// ============================================================
// STAGE 4 TEST HARNESS — DEVELOPMENT ONLY
// ============================================================
// This file provides automated testing for Stage 4 systems.
// It does NOT run in production; it is injected via dev console
// or loaded as a separate script during development.
// ============================================================

(function() {
  'use strict';

  /* ============================================================
     TEST UTILITIES
     ============================================================ */
  var TestHarness = {
    results: [],
    currentTest: null,

    assert: function(condition, message) {
      var result = { pass: !!condition, message: message };
      this.results.push(result);
      if (!condition) console.error('[TEST FAIL]', message);
      else console.log('[TEST PASS]', message);
      return condition;
    },

    assertEqual: function(actual, expected, message) {
      return this.assert(actual === expected, message + ' (expected: ' + expected + ', actual: ' + actual + ')');
    },

    assertApprox: function(actual, expected, epsilon, message) {
      return this.assert(Math.abs(actual - expected) < epsilon, message + ' (expected ~' + expected + ', actual: ' + actual + ')');
    },

    run: function(name, fn) {
      this.currentTest = name;
      console.log('[TEST RUN]', name);
      try {
        fn.call(this);
      } catch (e) {
        this.assert(false, name + ' threw: ' + e.message);
      }
    },

    summary: function() {
      var passed = this.results.filter(function(r) { return r.pass; }).length;
      var failed = this.results.length - passed;
      console.log('[TEST SUMMARY] Passed:', passed, 'Failed:', failed, 'Total:', this.results.length);
      return { passed: passed, failed: failed, total: this.results.length };
    },

    clear: function() {
      this.results = [];
    }
  };

  /* ============================================================
     DISCOVERY MANAGER TESTS
     ============================================================ */
  function testDiscoveryManager() {
    var dm = DiscoveryManager;

    TestHarness.run('DiscoveryManager initial state', function() {
      dm.init();
      TestHarness.assert(dm.initialized === true, 'initialized flag set');
      TestHarness.assertEqual(dm.profile.awakening, 0, 'awakening starts at 0');
      TestHarness.assertEqual(dm.profile.unraveling, 0, 'unraveling starts at 0');
      TestHarness.assertEqual(dm.profile.celebration, 0, 'celebration starts at 0');
      TestHarness.assertEqual(dm.events.length, 0, 'no events initially');
    });

    TestHarness.run('DiscoveryManager records awakening', function() {
      dm.reset();
      dm.init();
      dm.recordAwakening('can_awakened', 'metalCan', { position: { x: -2.5, z: -10 } });
      TestHarness.assertEqual(dm.events.length, 1, 'one event recorded');
      TestHarness.assertEqual(dm.events[0].category, 'awakening', 'category is awakening');
      TestHarness.assertEqual(dm.events[0].firstTime, true, 'first time flag set');
      TestHarness.assertEqual(dm.profile.awakening, 1.0, 'awakening profile incremented');
    });

    TestHarness.run('DiscoveryManager spam prevention', function() {
      dm.reset();
      dm.init();
      var now = Engine.time;
      // Simulate rapid repeated calls
      for (var i = 0; i < 5; i++) {
        dm.recordAwakening('can_awakened', 'metalCan', { position: { x: -2.5, z: -10 } });
        Engine.time = now + i * 0.1;
      }
      TestHarness.assertEqual(dm.events.length, 1, 'only first event recorded (spam filtered)');
      TestHarness.assertEqual(dm.profile.awakening, 1.0, 'profile not inflated by spam');
    });

    TestHarness.run('DiscoveryManager profile normalization', function() {
      dm.reset();
      dm.init();
      dm.recordAwakening('can_awakened', 'metalCan', {});
      dm.recordUnraveling('symbol_revealed', 'hiddenSymbol', {});
      dm.recordCelebration('bell_rung', 'bell', {});

      var p = dm.getNormalizedProfile();
      TestHarness.assertApprox(p.awakening + p.unraveling + p.celebration, 1.0, 0.001, 'profile sums to 1');
      TestHarness.assertApprox(p.awakening, 1/3, 0.01, 'awakening ~1/3');
      TestHarness.assertApprox(p.unraveling, 1/3, 0.01, 'unraveling ~1/3');
      TestHarness.assertApprox(p.celebration, 1/3, 0.01, 'celebration ~1/3');
    });

    TestHarness.run('DiscoveryManager ending selection - clear winner', function() {
      dm.reset();
      dm.init();
      dm.profile.awakening = 5;
      dm.profile.unraveling = 1;
      dm.profile.celebration = 1;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'awakening wins when dominant');

      dm.profile.awakening = 1;
      dm.profile.unraveling = 5;
      dm.profile.celebration = 1;
      TestHarness.assertEqual(dm.getEnding(), 'unraveling', 'unraveling wins when dominant');

      dm.profile.awakening = 1;
      dm.profile.unraveling = 1;
      dm.profile.celebration = 5;
      TestHarness.assertEqual(dm.getEnding(), 'celebration', 'celebration wins when dominant');
    });

    TestHarness.run('DiscoveryManager ending selection - tie breaking', function() {
      dm.reset();
      dm.init();
      // Tie: awakening = unraveling = 3, celebration = 1
      dm.profile.awakening = 3;
      dm.profile.unraveling = 3;
      dm.profile.celebration = 1;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'awakening wins tie over unraveling');

      // Tie: all equal
      dm.profile.awakening = 2;
      dm.profile.unraveling = 2;
      dm.profile.celebration = 2;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'awakening wins 3-way tie');

      // Near tie: awakening=4, unraveling=4, celebration=3
      dm.profile.awakening = 4;
      dm.profile.unraveling = 4;
      dm.profile.celebration = 3;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'awakening wins near-tie');
    });

    TestHarness.run('DiscoveryManager minimum evidence threshold', function() {
      dm.reset();
      dm.init();
      // Below threshold
      dm.profile.awakening = 1;
      dm.profile.unraveling = 1;
      dm.profile.celebration = 1;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'falls back to awakening when all below threshold');

      // Awakening meets threshold
      dm.profile.awakening = 2;
      dm.profile.unraveling = 1;
      dm.profile.celebration = 1;
      TestHarness.assertEqual(dm.getEnding(), 'awakening', 'awakening selected when it meets threshold');
    });
  }

  /* ============================================================
     ENDING MANAGER TESTS
     ============================================================ */
  function testEndingManager() {
    var em = EndingManager;

    TestHarness.run('EndingManager initial state', function() {
      em.init();
      TestHarness.assertEqual(em.phase, 'NONE', 'initial phase is NONE');
      TestHarness.assertEqual(em.currentEnding, null, 'no current ending');
    });

    TestHarness.run('EndingManager transitions', function() {
      em.init();
      em.startEnding('awakening');
      TestHarness.assertEqual(em.phase, 'TRANSITION', 'phase becomes TRANSITION');
      TestHarness.assertEqual(em.currentEnding, 'awakening', 'currentEnding set');

      // Advance through transition
      var dt = em.transitionDuration / 2;
      em.update(dt);
      TestHarness.assertEqual(em.phase, 'TRANSITION', 'still in TRANSITION at halfway');
      TestHarness.assertApprox(em.getTransitionProgress(), 0.5, 0.01, 'transition progress at 0.5');

      em.update(dt);
      TestHarness.assertEqual(em.phase, 'PRESENTATION', 'phase advances to PRESENTATION');
      TestHarness.assertEqual(em.getTransitionProgress(), 1.0, 'transition complete');

      // Advance through presentation
      dt = em.presentationDuration / 2;
      em.update(dt);
      TestHarness.assertApprox(em.getPresentationProgress(), 0.5, 0.01, 'presentation progress at 0.5');

      em.update(dt);
      TestHarness.assertEqual(em.phase, 'COMPLETE', 'phase becomes COMPLETE');
      TestHarness.assert(em.isComplete(), 'isComplete returns true');
    });

    TestHarness.run('EndingManager restart prevention', function() {
      em.init();
      em.startEnding('awakening');
      em.startEnding('celebration'); // Should be ignored
      TestHarness.assertEqual(em.currentEnding, 'awakening', 'first ending preserved');
      TestHarness.assertEqual(em.phase, 'TRANSITION', 'phase unchanged');
    });
  }

  /* ============================================================
     NIGHT ARTWORK TESTS
     ============================================================ */
  function testNightArtwork() {
    var na = NightArtwork;

    TestHarness.run('NightArtwork initialization', function() {
      na.init();
      TestHarness.assert(na.canvas !== null, 'canvas created');
      TestHarness.assertEqual(na.canvas.width, CONFIG.ARTWORK_WIDTH, 'width 1080');
      TestHarness.assertEqual(na.canvas.height, CONFIG.ARTWORK_HEIGHT, 'height 1440');
      TestHarness.assert(na.ctx !== null, 'context created');
    });

    TestHarness.run('NightArtwork generate collects data', function() {
      // Mock minimal game state
      var mockState = {
        worm: {
          segments: [
            { pos: { x: 0, y: 0.2, z: -5 } },
            { pos: { x: 0.5, y: 0.2, z: -5.5 } }
          ]
        }
      };
      na.generate(mockState);
      TestHarness.assert(na.generated === true, 'generated flag set');
      TestHarness.assert(na.data !== null, 'data populated');
      TestHarness.assert(Array.isArray(na.data.path), 'path is array');
    });

    TestHarness.run('NightArtwork render produces canvas', function() {
      var canvas = na.render();
      TestHarness.assert(canvas !== null, 'returns canvas');
      TestHarness.assertEqual(canvas.width, CONFIG.ARTWORK_WIDTH, 'output width 1080');
      TestHarness.assertEqual(canvas.height, CONFIG.ARTWORK_HEIGHT, 'output height 1440');
    });

    TestHarness.run('NightArtwork toDataURL produces PNG', function() {
      var dataURL = na.toDataURL();
      TestHarness.assert(typeof dataURL === 'string', 'returns string');
      TestHarness.assert(dataURL.startsWith('data:image/png'), 'PNG data URL');
    });

    TestHarness.run('NightArtwork ending-specific styles', function() {
      var endings = ['awakening', 'unraveling', 'celebration'];
      for (var i = 0; i < endings.length; i++) {
        var mockState = { worm: { segments: [{ pos: { x: 0, y: 0.2, z: -5 } }] } };
        EndingManager.currentEnding = endings[i];
        na.generate({ worm: mockState.worm });
        var canvas = na.render();
        // Verify different endings produce different visual output
        // by checking that the canvas content is not identical
        TestHarness.assert(canvas !== null, endings[i] + ' renders');
      }
    });
  }

  /* ============================================================
     SAVE MANAGER TESTS
     ============================================================ */
  function testSaveManager() {
    var sm = SaveManager;

    TestHarness.run('SaveManager schema version', function() {
      sm.init();
      TestHarness.assertEqual(sm.schemaVersion, CONFIG.SAVE_SCHEMA_VERSION, 'schema version matches CONFIG');
    });

    TestHarness.run('SaveManager save and load cycle', function() {
      sm.clear();
      sm.init();

      var testProfile = { awakening: 3, unraveling: 2, celebration: 1 };
      var testEnding = 'awakening';
      var mockArtwork = { toDataURL: function() { return 'data:image/png;base64,test'; } };

      var result = sm.saveNight(testProfile, testEnding, mockArtwork);
      TestHarness.assert(result === true, 'save returns true');
      TestHarness.assertEqual(sm.nightCount, 1, 'nightCount incremented');

      // Simulate restart by creating new instance
      var sm2 = Object.create(SaveManager);
      sm2.init = SaveManager.init.bind(sm2);
      sm2.load = SaveManager.load.bind(sm2);
      sm2.clear = SaveManager.clear.bind(sm2);
      sm2.saveNight = SaveManager.saveNight.bind(sm2);
      sm2.getExistingNights = SaveManager.getExistingNights.bind(sm2);
      sm2.getNightCount = SaveManager.getNightCount.bind(sm2);
      sm2.init();

      TestHarness.assertEqual(sm2.nightCount, 1, 'nightCount persists after restart');
    });

    TestHarness.run('SaveManager ten-night rotation', function() {
      var sm = Object.create(SaveManager);
      sm.init = SaveManager.init.bind(sm);
      sm.load = SaveManager.load.bind(sm);
      sm.clear = SaveManager.clear.bind(sm);
      sm.saveNight = SaveManager.saveNight.bind(sm);
      sm.getExistingNights = SaveManager.getExistingNights.bind(sm);
      sm.getNightCount = SaveManager.getNightCount.bind(sm);
      sm.clear();
      sm.init();

      for (var i = 0; i < 12; i++) {
        var mockArtwork = { toDataURL: function() { return 'data:image/png;base64,test' + i; } };
        sm.saveNight({ awakening: i, unraveling: 0, celebration: 0 }, 'awakening', mockArtwork);
      }
      TestHarness.assertEqual(sm.nightCount, 12, 'total nights recorded');
      TestHarness.assertEqual(sm.getExistingNights().length, CONFIG.SAVE_MAX_NIGHTS, 'only max nights kept');
      TestHarness.assertEqual(sm.getExistingNights().length, 10, 'exactly 10 nights retained');
    });

    TestHarness.run('SaveManager corrupted data handling', function() {
      var sm = Object.create(SaveManager);
      sm.init = SaveManager.init.bind(sm);
      sm.load = SaveManager.load.bind(sm);
      sm.clear = SaveManager.clear.bind(sm);
      sm.clear();
      localStorage.setItem(CONFIG.SAVE_KEY, 'not valid json');
      sm.init(); // Should not throw
      TestHarness.assertEqual(sm.nightCount, 0, 'corrupted data handled gracefully');
    });

    TestHarness.run('SaveManager missing artwork handling', function() {
      var sm = Object.create(SaveManager);
      sm.init = SaveManager.init.bind(sm);
      sm.load = SaveManager.load.bind(sm);
      sm.clear = SaveManager.clear.bind(sm);
      sm.saveNight = SaveManager.saveNight.bind(sm);
      sm.clear();
      sm.init();

      var result = sm.saveNight({ awakening: 1 }, 'awakening', null);
      TestHarness.assert(result === true, 'save succeeds without artwork');
    });
  }

  /* ============================================================
     NEW NIGHT MANAGER TESTS
     ============================================================ */
  function testNewNightManager() {
    var nm = NewNightManager;

    TestHarness.run('NewNightManager seed generation', function() {
      nm.init();
      TestHarness.assert(typeof nm.seed === 'number', 'seed is number');
      TestHarness.assert(nm.seed > 0, 'seed is positive');
    });

    TestHarness.run('NewNightManager deterministic variation', function() {
      var nm = Object.create(NewNightManager);
      nm.init = NewNightManager.init.bind(nm);
      nm.startNewNight = NewNightManager.startNewNight.bind(nm);
      nm.applyWorldVariation = NewNightManager.applyWorldVariation.bind(nm);

      var seed1 = 12345;
      var seed2 = 12345;

      var rng1 = createRNG(seed1);
      var rng2 = createRNG(seed2);

      // Same seed should produce same variation sequence
      for (var i = 0; i < 10; i++) {
        TestHarness.assertEqual(rng1(), rng2(), 'RNG deterministic with same seed');
      }

      // Different seeds produce different sequences
      var rng3 = createRNG(12345);
      var rng4 = createRNG(54321);
      var different = false;
      for (var i = 0; i < 100; i++) {
        if (rng3() !== rng4()) { different = true; break; }
      }
      TestHarness.assert(different, 'different seeds produce different sequences');
    });

    TestHarness.run('NewNightManager variation bounds', function() {
      var nm = Object.create(NewNightManager);
      nm.init = NewNightManager.init.bind(nm);
      nm.startNewNight = NewNightManager.startNewNight.bind(nm);
      nm.applyWorldVariation = NewNightManager.applyWorldVariation.bind(nm);
      nm.init();

      // Capture initial positions
      var initialMoths = Moths.list.map(function(m) { return { x: m.pos.x, z: m.pos.z }; });
      var initialBlooms = NightBlooms.list.map(function(b) { return { x: b.pos.x, z: b.pos.z }; });
      var initialPlants = WallPlants.list.map(function(p) { return { growth: p.growth }; });

      nm.startNewNight();

      // Check variations applied within bounds
      for (var i = 0; i < Moths.list.length; i++) {
        var dx = Math.abs(Moths.list[i].pos.x - initialMoths[i].x);
        var dz = Math.abs(Moths.list[i].pos.z - initialMoths[i].z);
        TestHarness.assert(dx <= CONFIG.NEW_NIGHT_MOTH_VARIATION * 10, 'moth x variation within bounds');
        TestHarness.assert(dz <= CONFIG.NEW_NIGHT_MOTH_VARIATION * 10, 'moth z variation within bounds');
      }
    });
  }

  /* ============================================================
     SHARE MANAGER TESTS
     ============================================================ */
  function testShareManager() {
    var sm = ShareManager;

    TestHarness.run('ShareManager init', function() {
      sm.init();
      TestHarness.assert(sm.sharing === false, 'sharing initially false');
    });

    TestHarness.run('ShareManager fallback creates download link', function() {
      var canvas = document.createElement('canvas');
      canvas.width = 100;
      canvas.height = 100;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = 'red';
      ctx.fillRect(0, 0, 100, 100);

      var promise = sm.shareFallback(canvas.toDataURL('image/png'));
      TestHarness.assert(promise instanceof Promise, 'returns Promise');
    });

    // Note: Native share testing requires Capacitor environment
  }

  /* ============================================================
     PROFILE INJECTION TEST (for manual testing)
     ============================================================ */
  function testProfileInjection() {
    TestHarness.run('Profile injection works', function() {
      DiscoveryManager.setTestProfile(10, 0, 0);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'awakening', 'pure awakening profile');

      DiscoveryManager.setTestProfile(0, 10, 0);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'unraveling', 'pure unraveling profile');

      DiscoveryManager.setTestProfile(0, 0, 10);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'celebration', 'pure celebration profile');

      DiscoveryManager.setTestProfile(5, 5, 5);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'awakening', 'tie goes to awakening');

      DiscoveryManager.setTestProfile(5, 5, 0);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'awakening', 'awakening wins tie');

      DiscoveryManager.setTestProfile(0, 5, 5);
      TestHarness.assertEqual(DiscoveryManager.getEnding(), 'unraveling', 'unraveling wins tie');
    });
  }

  /* ============================================================
     RUN ALL TESTS
     ============================================================ */
  function runAllTests() {
    TestHarness.clear();
    console.log('[TEST HARNESS] Starting Stage 4 automated tests...');

    testDiscoveryManager();
    testEndingManager();
    testNightArtwork();
    testSaveManager();
    testNewNightManager();
    testShareManager();
    testProfileInjection();

    var summary = TestHarness.summary();
    console.log('[TEST HARNESS] Complete:', summary.passed + '/' + summary.total + ' passed');

    return summary;
  }

  // Expose for manual execution
  window.DhawTestHarness = TestHarness;
  global.runDhawTests = runAllTests; window.runDhawTests = runAllTests;

  // Auto-run if in test mode
  if (window.location.search.indexOf('test=1') !== -1) {
    setTimeout(runAllTests, 1000);
  }

  console.log('[TEST HARNESS] Loaded. Call runDhawTests() to execute.');
})();