export default [
  {
    ignores: [
      "eslint.config.mjs",
      "node_modules/**",
      "www/**",
      "android/**",
      "builds/**",
      "releases/**",
      "test-evidence/**",
      "game.js"
    ]
  },
  {
    files: ["server.js", "test-runner.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        module: "readonly",
        exports: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        process: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        Buffer: "readonly",
        global: "readonly"
      }
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "warn"
    }
  },
  {
    files: ["test-harness.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        localStorage: "readonly",
        setTimeout: "readonly",
        global: "readonly",
        CONFIG: "readonly",
        Engine: "readonly",
        DiscoveryManager: "readonly",
        EndingManager: "readonly",
        NightArtwork: "readonly",
        SaveManager: "readonly",
        NewNightManager: "readonly",
        ShareManager: "readonly",
        Moths: "readonly",
        NightBlooms: "readonly",
        WallPlants: "readonly",
        createRNG: "readonly",
        Resonance: "readonly",
        WaterChannel: "readonly",
        CourtyardFountain: "readonly",
        ListeningWall: "readonly",
        HiddenSymbol: "readonly",
        MetalCan: "readonly",
        InteractiveWindow: "readonly",
        Bell: "readonly",
        GameState: "readonly",
        Input: "readonly"
      }
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "warn"
    }
  }
];
