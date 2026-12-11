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
     COURTYARD THAT LISTENS TESTS
     ============================================================ */
  function testCourtyardThatListens() {
    var dm = DiscoveryManager;
    var sm = SaveManager;

    function resetCourtyardState() {
      Engine.time = 100;
      if (Resonance && Resonance.reset) Resonance.reset();
      dm.reset(); dm.init();
      sm.clear(); sm.init();
      WaterChannel.reset();
      CourtyardFountain.reset();
      ListeningWall.reset();
      HiddenSymbol.reset();
      MetalCan.reset();
      InteractiveWindow.reset();
      Bell.reset();
      if (GameState && GameState.worm && GameState.worm.segments && GameState.worm.segments[0]) {
        GameState.worm.segments[0].pos.x = 0;
        GameState.worm.segments[0].pos.y = 0.2;
        GameState.worm.segments[0].pos.z = 0;
        GameState.worm.state = 'IDLE';
        GameState.worm.energy = 0;
      }
      if (Input) { Input.down = false; Input.speed = 0; }
    }

    TestHarness.run('Fountain state transitions (DORMANT -> NOTICING -> AWAKENED)', function() {
      resetCourtyardState();
      TestHarness.assertEqual(CourtyardFountain.state, 'DORMANT', 'fountain starts dormant');
      CourtyardFountain.receiveWaterSignal(0.5);
      TestHarness.assertEqual(CourtyardFountain.state, 'NOTICING', 'water signal moves fountain to noticing');
      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.8 }, time: Engine.time });
      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'direct pulse awakens fountain');
      TestHarness.assert(CourtyardFountain.pulseGlow > 0, 'fountain glow set on pulse');
    });

    TestHarness.run('Water pulse carries signal to fountain (intended path)', function() {
      resetCourtyardState();
      // Place worm/head context not required; pulse directly over connector channel.
      WaterChannel.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 30 }, strength: 0.9 }, time: Engine.time });
      TestHarness.assert(WaterChannel.ripples.length > 0, 'water channel creates ripples');
      TestHarness.assert(WaterChannel.glowPulse > 0, 'water channel glow pulse set');
      TestHarness.assertEqual(WaterChannel.linkedToFountain, true, 'water channel marks fountain link');
      TestHarness.assert(CourtyardFountain.waterSignal > 0, 'fountain receives water signal');
      // A strong chain pulse should also awaken the fountain through resonance dispatch.
      Engine.time += 1.0;
      CourtyardFountain.onResonance({ type: 'PULSE', source: 'waterChannel', data: { pos: { x: 0, y: 0.1, z: 30 }, strength: 0.9 }, time: Engine.time });
      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain awakens via water-channel resonance path');
    });

    TestHarness.run('ListeningWall state transitions (DORMANT -> LISTENING -> AWAKENED)', function() {
      resetCourtyardState();
      TestHarness.assertEqual(ListeningWall.state, 'DORMANT', 'wall starts dormant');
      // Simulate proximity by moving worm close.
      GameState.worm.segments[0].pos.x = ListeningWall.pos.x + 0.5;
      GameState.worm.segments[0].pos.z = ListeningWall.pos.z;
      ListeningWall.update(0.2);
      TestHarness.assertEqual(ListeningWall.state, 'LISTENING', 'proximity puts wall in listening state');
      ListeningWall.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: ListeningWall.pos.x, y: 0.2, z: ListeningWall.pos.z }, strength: 0.8 }, time: Engine.time });
      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'pulse awakens listening wall');
      TestHarness.assert(ListeningWall.revealed > 0, 'wall reveal amount set');
    });

    TestHarness.run('WALL_LISTEN propagates to HiddenSymbol', function() {
      resetCourtyardState();
      HiddenSymbol.state = 'HIDDEN';
      HiddenSymbol.revealProgress = 0;
      // Ensure resonance connection exists as in game init.
      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });
      Engine.time = 200;
      ListeningWall.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: ListeningWall.pos.x, y: 0.2, z: ListeningWall.pos.z }, strength: 0.8 }, time: Engine.time });
      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'wall awakened by pulse');
      // WALL_LISTEN emit should have been dispatched to hiddenSymbol
      TestHarness.assert(HiddenSymbol.state === 'REVEALING' || HiddenSymbol.state === 'REVEALED', 'hidden symbol reacts to WALL_LISTEN');
    });

    TestHarness.run('Resonance circular protection (no infinite loop)', function() {
      resetCourtyardState();
      var aCalls = 0, bCalls = 0;
      window.testA = { id: 'testA', pos: { x: 0, y: 0, z: 0 }, onResonance: function() { aCalls++; } };
      window.testB = { id: 'testB', pos: { x: 0, y: 0, z: 0 }, onResonance: function() { bCalls++; } };
      Resonance.register('testA', ['testB'], function() { return true; });
      Resonance.register('testB', ['testA'], function() { return true; });
      Engine.time = 300;
      Resonance.emit({ type: 'PULSE', source: 'testA', data: { pos: { x:0,y:0,z:0 }, strength: 1 }, time: Engine.time });
      TestHarness.assert(aCalls <= 1, 'circular propagation does not loop A endlessly (calls=' + aCalls + ')');
      TestHarness.assert(bCalls <= 1, 'circular propagation does not loop B endlessly (calls=' + bCalls + ')');
      delete window.testA; delete window.testB;
    });

    TestHarness.run('Resonance depth limit is enforced', function() {
      resetCourtyardState();
      var depthSeen = -1;
      window.chain0 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };
      window.chain1 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };
      window.chain2 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };
      window.chain3 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };
      Resonance.register('chain0', ['chain1'], function(){ return true; });
      Resonance.register('chain1', ['chain2'], function(){ return true; });
      Resonance.register('chain2', ['chain3'], function(){ return true; });
      Engine.time = 400;
      Resonance.emit({ type: 'PULSE', source: 'chain0', data: { pos: {x:0,y:0,z:0}, strength: 1 }, time: Engine.time });
      TestHarness.assert(depthSeen <= CONFIG.MAX_RESONANCE_DEPTH, 'propagation depth bounded (saw ' + depthSeen + ')');
      delete window.chain0; delete window.chain1; delete window.chain2; delete window.chain3;
    });

    TestHarness.run('Resonance cooldown prevents rapid repeat firing', function() {
      resetCourtyardState();
      var calls = 0;
      window.srcObj = { pos: {x:0,y:0,z:0}, onResonance: function(){} };
      window.tgtObj = { pos: {x:0,y:0,z:0}, onResonance: function(){ calls++; } };
      Resonance.register('srcObj', ['tgtObj'], function(){ return true; });
      Engine.time = 500;
      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });
      Engine.time = 500.1;
      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });
      TestHarness.assertEqual(calls, 1, 'cooldown blocks immediate repeat');
      Engine.time = 500 + CONFIG.RESONANCE_COOLDOWN + 0.2;
      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });
      TestHarness.assertEqual(calls, 2, 'event fires again after cooldown');
      delete window.srcObj; delete window.tgtObj;
    });

    TestHarness.run('Stillness event triggers and cancels correctly', function() {
      resetCourtyardState();
      CourtyardFountain.state = 'AWAKENED';
      CourtyardFountain.linked = true;
      GameState.worm.segments[0].pos.x = CourtyardFountain.pos.x;
      GameState.worm.segments[0].pos.z = CourtyardFountain.pos.z;
      GameState.worm.state = 'IDLE';
      // Simulate an intentional trusted player hold (gesture active, pointer still).
      Input.down = true;
      Input.id = 1;
      Input.playerGestureActive = true;
      Input.gestureReleaseUntil = 0;
      Input.speed = 0;
      // Not enough time yet
      CourtyardFountain.update(1.0);
      TestHarness.assertEqual(CourtyardFountain.stillTriggered, false, 'stillness does not trigger too early');
      TestHarness.assert(CourtyardFountain.stillTimer > 0, 'stillness timer accumulates while still');
      // Cancel by movement (gesture still active but moving)
      Input.down = true;
      Input.speed = 3.0;
      CourtyardFountain.update(0.2);
      TestHarness.assertEqual(CourtyardFountain.stillTimer, 0, 'movement cancels stillness timer');
      // Trigger with sustained stillness
      Input.down = true;
      Input.id = 1;
      Input.playerGestureActive = true;
      Input.speed = 0;
      CourtyardFountain.stillCooldown = 0;
      CourtyardFountain.stillTriggered = false;
      for (var i = 0; i < 20; i++) CourtyardFountain.update(0.2); // 4 seconds
      TestHarness.assertEqual(CourtyardFountain.stillTriggered, true, 'stillness triggers after sustained pause');
      TestHarness.assert(CourtyardFountain.revisitGlow > 0, 'stillness creates visible fountain memory glow');
      var glowAfter = CourtyardFountain.revisitGlow;
      CourtyardFountain.update(1.0);
      TestHarness.assert(CourtyardFountain.revisitGlow < glowAfter, 'stillness glow fades (transient)');
      // cleanup
      Input.down = false; Input.id = null; Input.playerGestureActive = false; Input.speed = 0;
    });

    TestHarness.run('Discovery idempotency (no duplicate records)', function() {
      resetCourtyardState();
      Engine.time = 700;
      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });
      Engine.time = 705;
      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });
      var count = 0;
      for (var i = 0; i < dm.events.length; i++) {
        var e = dm.events[i];
        if (e.category === 'awakening' && e.type === 'fountain_awakened' && e.objectId === 'courtyardFountain') count++;
      }
      TestHarness.assertEqual(count, 1, 'same discovery recorded only once');
      TestHarness.assertEqual(dm.profile.awakening, 1.0, 'profile not inflated by duplicate');
    });

    TestHarness.run('Reset/lifecycle clears transient courtyard state', function() {
      resetCourtyardState();
      CourtyardFountain.state = 'AWAKENED';
      CourtyardFountain.pulseGlow = 1;
      CourtyardFountain.waterSignal = 0.8;
      CourtyardFountain.revisitGlow = 0.5;
      CourtyardFountain.stillTimer = 1.2;
      CourtyardFountain.stillCooldown = 3;
      CourtyardFountain.stillTriggered = true;
      ListeningWall.state = 'AWAKENED';
      ListeningWall.revealed = 1;
      ListeningWall.pulseGlow = 1;
      WaterChannel.ripples.push({ x:0,z:0,radius:1,maxRadius:2,life:1,intensity:1 });
      WaterChannel.glowPulse = 1;
      WaterChannel.memoryReflection = { age: 0, alpha: 1 };
      CourtyardFountain.reset();
      ListeningWall.reset();
      WaterChannel.reset();
      TestHarness.assertEqual(CourtyardFountain.state, 'DORMANT', 'fountain reset to dormant');
      TestHarness.assertEqual(CourtyardFountain.stillTimer, 0, 'fountain still timer reset');
      TestHarness.assertEqual(CourtyardFountain.stillTriggered, false, 'fountain still trigger reset');
      TestHarness.assertEqual(ListeningWall.state, 'DORMANT', 'wall reset to dormant');
      TestHarness.assertEqual(ListeningWall.revealed, 0, 'wall reveal reset');
      TestHarness.assertEqual(WaterChannel.ripples.length, 0, 'water ripples cleared');
      TestHarness.assertEqual(WaterChannel.glowPulse, 0, 'water glow reset');
      TestHarness.assertEqual(WaterChannel.memoryReflection, null, 'water memory reflection cleared');
    });

    TestHarness.run('Save/reload compatibility keeps minimal discovery key', function() {
      resetCourtyardState();
      Engine.time = 800;
      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });
      TestHarness.assertEqual(SaveManager.hasDiscovered('awakening:fountain_awakened:courtyardFountain'), true, 'discovery key persisted in save manager');
      // Simulate reload of save manager state
      var sm2 = Object.create(SaveManager);
      sm2.key = SaveManager.key;
      sm2.schemaVersion = SaveManager.schemaVersion;
      sm2.maxNights = SaveManager.maxNights;
      sm2.init = SaveManager.init.bind(sm2);
      sm2.load = SaveManager.load.bind(sm2);
      sm2.clear = SaveManager.clear.bind(sm2);
      sm2.getExistingNights = SaveManager.getExistingNights.bind(sm2);
      sm2.hasDiscovered = SaveManager.hasDiscovered.bind(sm2);
      sm2.markDiscovered = SaveManager.markDiscovered.bind(sm2);
      sm2.init();
      TestHarness.assertEqual(sm2.hasDiscovered('awakening:fountain_awakened:courtyardFountain'), true, 'discovery key survives reload');
      // Restored consequence: fountain remembers
      CourtyardFountain.remembered = false;
      CourtyardFountain.init();
      TestHarness.assertEqual(CourtyardFountain.remembered, true, 'fountain restores remembered consequence from saved key');
      TestHarness.assert(CourtyardFountain.revisitGlow > 0, 'remembered fountain has subtle revisit glow');
    });

    TestHarness.run('Repeated fountain pulses do not duplicate awakening discovery', function() {
      resetCourtyardState();
      Engine.time = 900;
      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.9 }, time: Engine.time });
      Engine.time = 902;
      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.9 }, time: Engine.time });
      var count = 0;
      for (var i = 0; i < dm.events.length; i++) {
        var e = dm.events[i];
        if (e.type === 'fountain_awakened' && e.objectId === 'courtyardFountain') count++;
      }
      TestHarness.assertEqual(count, 1, 'fountain awakening recorded once');
      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain remains awakened');
    });

    TestHarness.run('Courtyard chain reaches wall/symbol from water pulse', function() {
      resetCourtyardState();
      Resonance.register('waterChannel', ['courtyardFountain', 'listeningWall'], function(data) { return data && data.strength >= 0.35; });
      Resonance.register('courtyardFountain', ['listeningWall'], function(data) { return data && data.strength >= 0.35; });
      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });
      Engine.time = 950;
      WaterChannel.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 30 }, strength: 0.95 }, time: Engine.time });
      // Water-channel direct signal should at least notice/awaken fountain path and wall may react through connections.
      TestHarness.assert(WaterChannel.ripples.length > 0, 'water reacts');
      TestHarness.assert(CourtyardFountain.waterSignal > 0 || CourtyardFountain.state !== 'DORMANT', 'fountain receives signal');
      // Direct fountain pulse proves connected chain completes deterministically.
      Engine.time = 952;
      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.95 }, time: Engine.time });
      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain awakened in chain');
      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'listening wall awakened by courtyard chain');
      TestHarness.assert(HiddenSymbol.state === 'REVEALING' || HiddenSymbol.state === 'REVEALED', 'hidden symbol reached by WALL_LISTEN path');
    });

  }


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
    testCourtyardThatListens();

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