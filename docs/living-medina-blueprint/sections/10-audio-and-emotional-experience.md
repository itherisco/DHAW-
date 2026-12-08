# 10 — Audio and Emotional Experience Specification

## 1. Evidence (current)
- Web Audio API: `AudioContext` / `webkitAudioContext`, `Audio` object with init/resume/mute, master gain, voice limiting (`MAX_AUDIO_VOICES` in CONFIG context per performance report mentions) [Evidence: `index.html`, `DHAW_PERFORMANCE_REPORT.md`].
- Implemented cues (from code reads/reports): gather chime/hum, proximity hum, lamp/object tones, bloom notes scale (`BLOOM_SCALE_NOTES`), ending music variants, dawn pad, harmonic chords on combos [Evidence: `Worm`, `Audio`, `NightBlooms`, `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md`].
- Mute toggle and palette/audio ties mentioned in reports (`MetaProgress.muted`, archive controls) [Evidence].

## 2. Sound identity pillars [Proposed]
- **Material honesty:** stone = soft thuds/filtered noise bursts (subtle), metal = bright but short decays, water = sine + noise breath, plants/blooms = pentatonic-ish gentle tones, glyphs = sustained triangles/sines with slow attack.
- **Restraint:** prefer **space and silence** between events; never layer more than a few melodic voices.
- **Arabic/Maghrebi color (tasteful):** suggest **modes/scales** inspired by regional music in melodic choices for endings/blooms (research needed) without exoticizing — use as harmonic palette, not caricature. **Speculative** until composer/consultation input.

## 3. Layer model [Proposed]
1. **Bed (ambient):** looped, very low gain synthesized textures per zone/mood (e.g. low drone + distant wind hiss for alley; softer water bed in courtyard; hollow reverb tail in passage). Crossfade on zone transitions (short).
2. **Event cues:** one-shots for pulses, awakenings, reveals (existing direction to expand).
3. **Reactive layer:** proximity hums and gather hum (exists) — ensure they **duck** event cues slightly.
4. **Stingers:** ending music themes (exists) + optional gate unlock chime.

## 4. Mapping examples (align to current)
| Event | Sound character [Proposed] |
|-------|----------------------------|
| Worm GATHER start | Soft breath + rising sine (exists partial) |
| MIN_PULSE_ENERGY reached | Clear chime (distinct pitch) |
| PULSE fire | Low thump + filtered sweep + optional sparkle |
| MetalCan awaken | Dull metal ring, slightly detuned pair |
| Bell ring | Bronze strike, longer decay |
| Window lit | Glassy sine swell |
| Bloom open | Note from `BLOOM_SCALE_NOTES` (exists) + soft pad swell |
| Moth flutter near | High flutter noise bursts, very quiet |
| PassageGate unlock | Layered triad, slow release |
| Dawn Altar ready | Sustained pad + distant bell harmonic |

## 5. Technical constraints
- Respect `MAX_AUDIO_VOICES` (cap total oscillators/buffers playing). [Evidence]
- Resume `AudioContext` on user gesture (already handled) [Evidence].
- All audio optional via mute; provide **separate** mute for music vs SFX later only if needed — start with single mute (current behavior per reports). [Evidence]
- Test on Android Chrome/WebView: some devices have latency; prefer short attack sounds for feedback.

## 6. Spatialization (illusion, no true 3D audio engine required)
- Pan lightly based on world X relative to camera/player head approximation (cheap): `pan = clamp((sourceX - wormX) / 10, -1, 1)` applied via `StereoPannerNode` if available, fallback to equal power mix. [Proposed]

## 7. Accessibility
- Never make a critical gameplay cue **audio-only** without a visual counterpart (worm glow, ring, object flash already provide visuals). Maintain this rule.

## 8. Acceptance criteria
- In a quiet room test, player can distinguish “can,” “bell,” “window,” “bloom” by sound within one night of play (informal).
- No audio clicks/pops on rapid repeated pulses (test with stress script).
- Mute persists across sessions if `MetaProgress`/Save stores it (verify current behavior).
