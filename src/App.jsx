import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  X,
  Sliders,
  Layers,
  Award,
  Palette,
  Keyboard,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CornerDownLeft,
  Delete,
  CheckCircle2,
  Zap
} from 'lucide-react';

// ============================================================================
// 1. KEYCAP COLORWAY THEMES & DESKMAT ENVIRONMENTS
// ============================================================================
const KEYCAP_THEMES = {
  matchaMilk: {
    id: 'matchaMilk',
    name: 'Matcha Milk',
    tagline: 'Cream alphas, sage modifiers & warm wood deskmat',
    isDark: false,
    pageBg: '#EDE3D2',
    deskmatStyle: {
      background:
        'repeating-linear-gradient(90deg, rgba(168, 126, 82, 0.06) 0px, rgba(168, 126, 82, 0.06) 2px, transparent 2px, transparent 18px), linear-gradient(135deg, #DFC8A6 0%, #D3B48C 50%, #C6A276 100%)',
    },
    deskmatStitch: 'rgba(104, 72, 42, 0.35)',
    alphaBg: '#FAF6EE',
    alphaSkirt: '#DDD3C0',
    alphaText: '#2A3B2E',
    modBg: '#7FA37C',
    modSkirt: '#5D805A',
    modText: '#FAF8F2',
    accentBg: '#E69A73',
    accentSkirt: '#C47750',
    accentText: '#FFFDF9',
    panelBg: '#FAF7F0',
    panelSubtle: '#EFE9DC',
    panelInk: '#223026',
    panelMuted: '#5C6E60',
    panelBorder: '#223026',
    uiAccent: '#5D805A',
    uiAccentText: '#FFFFFF',
  },
  sakuraDream: {
    id: 'sakuraDream',
    name: 'Sakura Dream',
    tagline: 'Blush white alphas, strawberry modifiers & rose deskmat',
    isDark: false,
    pageBg: '#FCEBF0',
    deskmatStyle: {
      background:
        'radial-gradient(circle at 20% 25%, #FFE3EC 0%, transparent 50%), radial-gradient(circle at 80% 75%, #FFD6E5 0%, transparent 55%), linear-gradient(135deg, #FAD4E1 0%, #F5C2D4 100%)',
    },
    deskmatStitch: 'rgba(176, 78, 112, 0.35)',
    alphaBg: '#FFF8FA',
    alphaSkirt: '#E8D3DC',
    alphaText: '#4A2535',
    modBg: '#EC8CA9',
    modSkirt: '#C96886',
    modText: '#FFF9FB',
    accentBg: '#FF759F',
    accentSkirt: '#D6527B',
    accentText: '#FFFFFF',
    panelBg: '#FFF9FB',
    panelSubtle: '#FCE8EF',
    panelInk: '#3D1E2B',
    panelMuted: '#7A5263',
    panelBorder: '#3D1E2B',
    uiAccent: '#D96286',
    uiAccentText: '#FFFFFF',
  },
  retro1984: {
    id: 'retro1984',
    name: 'Retro 1984',
    tagline: 'Warm beige alphas, classic slate/terracotta & wool felt',
    isDark: false,
    pageBg: '#DFDDD6',
    deskmatStyle: {
      background:
        'radial-gradient(rgba(60, 62, 68, 0.12) 1px, transparent 0), linear-gradient(135deg, #C7C5BD 0%, #B5B3AA 100%)',
      backgroundSize: '12px 12px, 100% 100%',
    },
    deskmatStitch: 'rgba(55, 58, 64, 0.38)',
    alphaBg: '#EFECE2',
    alphaSkirt: '#CEC9BA',
    alphaText: '#2A2D34',
    modBg: '#7E8691',
    modSkirt: '#5D646E',
    modText: '#F8F7F2',
    accentBg: '#D46A4E',
    accentSkirt: '#AD4D34',
    accentText: '#FFFDF9',
    panelBg: '#F7F5EE',
    panelSubtle: '#E8E4D8',
    panelInk: '#252830',
    panelMuted: '#5C616E',
    panelBorder: '#252830',
    uiAccent: '#D46A4E',
    uiAccentText: '#FFFFFF',
  },
  cyberMidnight: {
    id: 'cyberMidnight',
    name: 'Cyber Midnight',
    tagline: 'Obsidian keycaps, lavender/cyan legends & dark grid mat',
    isDark: true,
    pageBg: '#0E101A',
    deskmatStyle: {
      background:
        'linear-gradient(rgba(129, 140, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(135deg, #141829 0%, #0D101D 100%)',
      backgroundSize: '26px 26px, 26px 26px, 100% 100%',
    },
    deskmatStitch: 'rgba(129, 140, 248, 0.4)',
    alphaBg: '#1E2235',
    alphaSkirt: '#111421',
    alphaText: '#67E8F9',
    modBg: '#2A2547',
    modSkirt: '#18142E',
    modText: '#C4B5FD',
    accentBg: '#8B5CF6',
    accentSkirt: '#6339C9',
    accentText: '#FFFFFF',
    panelBg: '#161929',
    panelSubtle: '#20253B',
    panelInk: '#F1F5F9',
    panelMuted: '#94A3B8',
    panelBorder: '#3B4266',
    uiAccent: '#8B5CF6',
    uiAccentText: '#FFFFFF',
  },
};

// ============================================================================
// 2. MECHANICAL SWITCH PROFILES
// ============================================================================
const SWITCH_PROFILES = {
  creamyMilk: {
    id: 'creamyMilk',
    name: 'Creamy Milk',
    typeLabel: 'Linear',
    specs: '45g Linear • Deep Thock',
    travel: '2.0mm Actuation • 3.8mm Total',
    description: 'Factory-lubed POM stem with a rich, creamy low-mid thock.',
    stemColor: '#F5E6C8',
    housingColor: '#FFFDF8',
    accentColor: '#E69A73',
  },
  matchaPanda: {
    id: 'matchaPanda',
    name: 'Matcha Panda',
    typeLabel: 'Tactile',
    specs: '55g Tactile • Crisp Snap',
    travel: '1.9mm Actuation • 3.6mm Total',
    description: 'Rounded top tactile bump with an energetic, snappy bottom-out.',
    stemColor: '#6E9E6B',
    housingColor: '#E9F2E6',
    accentColor: '#5D805A',
  },
  sakuraJade: {
    id: 'sakuraJade',
    name: 'Sakura Jade',
    typeLabel: 'Clicky',
    specs: '50g Clicky • Click Bar',
    travel: '1.8mm Actuation • 3.6mm Total',
    description: 'Thick bronze click-bar producing crisp dual press & return clicks.',
    stemColor: '#F2799D',
    housingColor: '#FCE8EF',
    accentColor: '#D96286',
  },
  silentCloud: {
    id: 'silentCloud',
    name: 'Silent Cloud',
    typeLabel: 'Dampened',
    specs: '42g Silent • Pillowy Thud',
    travel: '1.8mm Actuation • 3.5mm Total',
    description: 'Dual silicone stem dampeners for whisper-quiet midnight typing.',
    stemColor: '#93C5FD',
    housingColor: '#EFF6FF',
    accentColor: '#60A5FA',
  },
};

// ============================================================================
// 3. CASE FINISHES, RGB UNDERGLOW & ARTISAN ESC OPTIONS
// ============================================================================
const CASE_FINISHES = {
  frostedAcrylic: {
    id: 'frostedAcrylic',
    name: 'Frosted Acrylic',
    chassisStyle: {
      background:
        'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(235,240,248,0.58) 100%)',
      backdropFilter: 'blur(12px)',
      border: '2px solid rgba(255,255,255,0.88)',
      boxShadow:
        '0 18px 0 rgba(175, 185, 204, 0.72), 0 28px 48px rgba(15, 23, 42, 0.25), inset 0 2px 3px rgba(255,255,255,0.9)',
    },
    plateBg: 'rgba(30, 34, 46, 0.32)',
  },
  anodizedAluminum: {
    id: 'anodizedAluminum',
    name: 'Anodized Aluminum',
    chassisStyle: {
      background:
        'linear-gradient(145deg, #525866 0%, #383D47 52%, #2B2F38 100%)',
      border: '2px solid #6E7687',
      boxShadow:
        '0 18px 0 #1E2128, 0 28px 48px rgba(0, 0, 0, 0.42), inset 0 1px 2px rgba(255,255,255,0.28)',
    },
    plateBg: '#16181F',
  },
  creamPolycarbonate: {
    id: 'creamPolycarbonate',
    name: 'Cream Polycarbonate',
    chassisStyle: {
      background:
        'linear-gradient(180deg, #FBF6EC 0%, #EDE3D1 100%)',
      border: '2px solid #2A2622',
      boxShadow:
        '0 18px 0 #C8B99E, 0 28px 44px rgba(42, 34, 24, 0.24), inset 0 2px 3px rgba(255,255,255,0.85)',
    },
    plateBg: '#3D352C',
  },
};

const RGB_MODES = [
  { id: 'softWarm', name: 'Soft Warm' },
  { id: 'pastelRainbow', name: 'Pastel Rainbow' },
  { id: 'off', name: 'Off' },
];

const ARTISAN_OPTIONS = [
  { id: 'catPaw', name: 'Cat Paw' },
  { id: 'matchaCup', name: 'Matcha Cup' },
  { id: 'pixelHeart', name: 'Pixel Heart' },
  { id: 'sleepyStar', name: 'Sleepy Star' },
  { id: 'standard', name: 'Standard Esc' },
];

const TYPING_QUOTES = [
  'The gentle clack of lubed tactile switches turns quiet mornings into cozy creative rituals.',
  'Crafting tiny playful interfaces with warm colors, crisp typography, and satisfying sound design.',
  'Take a deep breath, rest your wrists lightly, and enjoy the rhythmic thock of every keystroke.',
  'Custom mechanical keyboards blend tactile engineering with cute personal desk aesthetics.',
  'Small consistent progress each day builds extraordinary craft over time.',
];

// ============================================================================
// 4. EXACT 65% MECHANICAL KEYBOARD LAYOUT (5 ROWS x 15.00u EACH)
// ============================================================================
const KEYBOARD_ROWS = [
  // Row 1: 1 + 12 + 2 = 15u
  [
    { code: 'Escape', label: 'Esc', w: 1, role: 'accent', isArtisan: true },
    { code: 'Digit1', label: '1', sub: '!', char: '1', shiftChar: '!', w: 1, role: 'alpha' },
    { code: 'Digit2', label: '2', sub: '@', char: '2', shiftChar: '@', w: 1, role: 'alpha' },
    { code: 'Digit3', label: '3', sub: '#', char: '3', shiftChar: '#', w: 1, role: 'alpha' },
    { code: 'Digit4', label: '4', sub: '$', char: '4', shiftChar: '$', w: 1, role: 'alpha' },
    { code: 'Digit5', label: '5', sub: '%', char: '5', shiftChar: '%', w: 1, role: 'alpha' },
    { code: 'Digit6', label: '6', sub: '^', char: '6', shiftChar: '^', w: 1, role: 'alpha' },
    { code: 'Digit7', label: '7', sub: '&', char: '7', shiftChar: '&', w: 1, role: 'alpha' },
    { code: 'Digit8', label: '8', sub: '*', char: '8', shiftChar: '*', w: 1, role: 'alpha' },
    { code: 'Digit9', label: '9', sub: '(', char: '9', shiftChar: '(', w: 1, role: 'alpha' },
    { code: 'Digit0', label: '0', sub: ')', char: '0', shiftChar: ')', w: 1, role: 'alpha' },
    { code: 'Minus', label: '-', sub: '_', char: '-', shiftChar: '_', w: 1, role: 'alpha' },
    { code: 'Equal', label: '=', sub: '+', char: '=', shiftChar: '+', w: 1, role: 'alpha' },
    { code: 'Backspace', label: 'Backspace', icon: 'backspace', w: 2, role: 'mod', isStabilized: true },
  ],
  // Row 2: 1.5 + 12 + 1.5 = 15u
  [
    { code: 'Tab', label: 'Tab', w: 1.5, role: 'mod' },
    { code: 'KeyQ', label: 'Q', char: 'q', shiftChar: 'Q', w: 1, role: 'alpha' },
    { code: 'KeyW', label: 'W', char: 'w', shiftChar: 'W', w: 1, role: 'alpha' },
    { code: 'KeyE', label: 'E', char: 'e', shiftChar: 'E', w: 1, role: 'alpha' },
    { code: 'KeyR', label: 'R', char: 'r', shiftChar: 'R', w: 1, role: 'alpha' },
    { code: 'KeyT', label: 'T', char: 't', shiftChar: 'T', w: 1, role: 'alpha' },
    { code: 'KeyY', label: 'Y', char: 'y', shiftChar: 'Y', w: 1, role: 'alpha' },
    { code: 'KeyU', label: 'U', char: 'u', shiftChar: 'U', w: 1, role: 'alpha' },
    { code: 'KeyI', label: 'I', char: 'i', shiftChar: 'I', w: 1, role: 'alpha' },
    { code: 'KeyO', label: 'O', char: 'o', shiftChar: 'O', w: 1, role: 'alpha' },
    { code: 'KeyP', label: 'P', char: 'p', shiftChar: 'P', w: 1, role: 'alpha' },
    { code: 'BracketLeft', label: '[', sub: '{', char: '[', shiftChar: '{', w: 1, role: 'alpha' },
    { code: 'BracketRight', label: ']', sub: '}', char: ']', shiftChar: '}', w: 1, role: 'alpha' },
    { code: 'Backslash', label: '\\', sub: '|', char: '\\', shiftChar: '|', w: 1.5, role: 'mod' },
  ],
  // Row 3: 1.75 + 11 + 2.25 = 15u
  [
    { code: 'CapsLock', label: 'Caps', w: 1.75, role: 'mod' },
    { code: 'KeyA', label: 'A', char: 'a', shiftChar: 'A', w: 1, role: 'alpha' },
    { code: 'KeyS', label: 'S', char: 's', shiftChar: 'S', w: 1, role: 'alpha' },
    { code: 'KeyD', label: 'D', char: 'd', shiftChar: 'D', w: 1, role: 'alpha' },
    { code: 'KeyF', label: 'F', char: 'f', shiftChar: 'F', w: 1, role: 'alpha', homing: true },
    { code: 'KeyG', label: 'G', char: 'g', shiftChar: 'G', w: 1, role: 'alpha' },
    { code: 'KeyH', label: 'H', char: 'h', shiftChar: 'H', w: 1, role: 'alpha' },
    { code: 'KeyJ', label: 'J', char: 'j', shiftChar: 'J', w: 1, role: 'alpha', homing: true },
    { code: 'KeyK', label: 'K', char: 'k', shiftChar: 'K', w: 1, role: 'alpha' },
    { code: 'KeyL', label: 'L', char: 'l', shiftChar: 'L', w: 1, role: 'alpha' },
    { code: 'Semicolon', label: ';', sub: ':', char: ';', shiftChar: ':', w: 1, role: 'alpha' },
    { code: 'Quote', label: "'", sub: '"', char: "'", shiftChar: '"', w: 1, role: 'alpha' },
    { code: 'Enter', label: 'Enter', icon: 'enter', w: 2.25, role: 'accent', isStabilized: true },
  ],
  // Row 4: 2.25 + 10 + 1.75 + 1 = 15u
  [
    { code: 'ShiftLeft', label: 'Shift', w: 2.25, role: 'mod', isStabilized: true },
    { code: 'KeyZ', label: 'Z', char: 'z', shiftChar: 'Z', w: 1, role: 'alpha' },
    { code: 'KeyX', label: 'X', char: 'x', shiftChar: 'X', w: 1, role: 'alpha' },
    { code: 'KeyC', label: 'C', char: 'c', shiftChar: 'C', w: 1, role: 'alpha' },
    { code: 'KeyV', label: 'V', char: 'v', shiftChar: 'V', w: 1, role: 'alpha' },
    { code: 'KeyB', label: 'B', char: 'b', shiftChar: 'B', w: 1, role: 'alpha' },
    { code: 'KeyN', label: 'N', char: 'n', shiftChar: 'N', w: 1, role: 'alpha' },
    { code: 'KeyM', label: 'M', char: 'm', shiftChar: 'M', w: 1, role: 'alpha' },
    { code: 'Comma', label: ',', sub: '<', char: ',', shiftChar: '<', w: 1, role: 'alpha' },
    { code: 'Period', label: '.', sub: '>', char: '.', shiftChar: '>', w: 1, role: 'alpha' },
    { code: 'Slash', label: '/', sub: '?', char: '/', shiftChar: '?', w: 1, role: 'alpha' },
    { code: 'ShiftRight', label: 'Shift', w: 1.75, role: 'mod' },
    { code: 'ArrowUp', label: 'Up', icon: 'up', w: 1, role: 'accent' },
  ],
  // Row 5: 1.25 + 1.25 + 1.25 + 6.25 + 1 + 1 + 1 + 1 + 1 = 15u
  [
    { code: 'ControlLeft', label: 'Ctrl', w: 1.25, role: 'mod' },
    { code: 'MetaLeft', label: 'Win', w: 1.25, role: 'mod' },
    { code: 'AltLeft', label: 'Alt', w: 1.25, role: 'mod' },
    { code: 'Space', label: '', char: ' ', shiftChar: ' ', w: 6.25, role: 'alpha', isSpace: true },
    { code: 'AltRight', label: 'Alt', w: 1, role: 'mod' },
    { code: 'ControlRight', label: 'Fn', w: 1, role: 'mod' },
    { code: 'ArrowLeft', label: 'Left', icon: 'left', w: 1, role: 'accent' },
    { code: 'ArrowDown', label: 'Down', icon: 'down', w: 1, role: 'accent' },
    { code: 'ArrowRight', label: 'Right', icon: 'right', w: 1, role: 'accent' },
  ],
];

// ============================================================================
// 5. PROCEDURAL WEB AUDIO MECHANICAL SWITCH SYNTHESIZER
// ============================================================================
class MechanicalSwitchAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.isMuted = false;
    this.volume = 0.85;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(
      this.isMuted ? 0 : this.volume,
      this.ctx.currentTime
    );
    this.masterGain.connect(this.ctx.destination);

    // Pre-build a crisp 1-second white/pink transient noise buffer
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate;
    const buf = this.ctx.createBuffer(1, len, sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
    }
    this.noiseBuffer = buf;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, now, 0.015);
    }
  }

  setVolume(vol) {
    this.volume = vol;
    if (this.ctx && this.masterGain && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.015);
    }
  }

  /**
   * Synthesizes a single mechanical switch acoustic event.
   * @param {string} switchId - 'creamyMilk' | 'matchaPanda' | 'sakuraJade' | 'silentCloud'
   * @param {boolean} isKeyUp - true for top-out release, false for bottom-out press
   * @param {number} sizeScale - 0.76 for spacebar, 0.88 for modifiers, 1.0 for 1u keys
   */
  playSwitch(switchId = 'creamyMilk', isKeyUp = false, sizeScale = 1.0) {
    this.init();
    if (!this.ctx || this.isMuted || !this.noiseBuffer) return;

    const now = this.ctx.currentTime;
    // Natural per-keystroke micro-variation (±4.5%) so rapid typing sounds authentic
    const jitter = 0.955 + Math.random() * 0.09;
    const pitchMult = sizeScale * jitter;
    const levelMult = isKeyUp ? 0.52 : 1.0;

    if (switchId === 'creamyMilk') {
      // 1. CREAMY MILK (LINEAR): Deep, warm, thocky low-mid resonance
      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();
      const bodyFilter = this.ctx.createBiquadFilter();

      bodyOsc.type = 'triangle';
      const startFreq = (isKeyUp ? 175 : 225) * pitchMult;
      const endFreq = (isKeyUp ? 60 : 68) * pitchMult;
      bodyOsc.frequency.setValueAtTime(startFreq, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.032);

      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(640 * jitter, now);
      bodyFilter.Q.setValueAtTime(1.6, now);

      bodyGain.gain.setValueAtTime(0.001, now);
      bodyGain.gain.linearRampToValueAtTime(0.42 * levelMult, now + 0.003);
      bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.048);

      bodyOsc.connect(bodyFilter);
      bodyFilter.connect(bodyGain);
      bodyGain.connect(this.masterGain);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.052);

      // Soft creamy stem impact transient
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime((isKeyUp ? 920 : 780) * pitchMult, now);
      noiseFilter.Q.setValueAtTime(1.2, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.26 * levelMult, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noise.start(now, Math.random() * 0.5, 0.025);
    } else if (switchId === 'matchaPanda') {
      // 2. MATCHA PANDA (TACTILE): Crisp tactile leaf bump + punchy warm bottom-out
      const bumpDelay = isKeyUp ? 0.004 : 0.0;
      const impactDelay = isKeyUp ? 0.0 : 0.006;

      // Tactile leaf snap transient
      const snapNoise = this.ctx.createBufferSource();
      snapNoise.buffer = this.noiseBuffer;
      const snapFilter = this.ctx.createBiquadFilter();
      snapFilter.type = 'bandpass';
      snapFilter.frequency.setValueAtTime(1850 * jitter, now + bumpDelay);
      snapFilter.Q.setValueAtTime(2.4, now + bumpDelay);

      const snapGain = this.ctx.createGain();
      snapGain.gain.setValueAtTime(0.32 * levelMult, now + bumpDelay);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + bumpDelay + 0.012);

      snapNoise.connect(snapFilter);
      snapFilter.connect(snapGain);
      snapGain.connect(this.masterGain);
      snapNoise.start(now + bumpDelay, Math.random() * 0.5, 0.02);

      // Punchy housing resonance
      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime((isKeyUp ? 220 : 285) * pitchMult, now + impactDelay);
      bodyOsc.frequency.exponentialRampToValueAtTime(84 * pitchMult, now + impactDelay + 0.03);

      bodyGain.gain.setValueAtTime(0.001, now + impactDelay);
      bodyGain.gain.linearRampToValueAtTime(0.38 * levelMult, now + impactDelay + 0.002);
      bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + impactDelay + 0.042);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(this.masterGain);
      bodyOsc.start(now + impactDelay);
      bodyOsc.stop(now + impactDelay + 0.046);
    } else if (switchId === 'sakuraJade') {
      // 3. SAKURA JADE (CLICKY): Bright metallic click-bar on both press & return
      const clickNoise = this.ctx.createBufferSource();
      clickNoise.buffer = this.noiseBuffer;

      const clickFilter = this.ctx.createBiquadFilter();
      clickFilter.type = 'bandpass';
      clickFilter.frequency.setValueAtTime((isKeyUp ? 3900 : 3450) * jitter, now);
      clickFilter.Q.setValueAtTime(3.2, now);

      const clickGain = this.ctx.createGain();
      clickGain.gain.setValueAtTime(isKeyUp ? 0.34 : 0.48, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.013);

      clickNoise.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(this.masterGain);
      clickNoise.start(now, Math.random() * 0.5, 0.02);

      // Crisp high-mid clack body
      const clackOsc = this.ctx.createOscillator();
      const clackGain = this.ctx.createGain();
      clackOsc.type = 'triangle';
      clackOsc.frequency.setValueAtTime((isKeyUp ? 360 : 430) * pitchMult, now + 0.003);
      clackOsc.frequency.exponentialRampToValueAtTime(125 * pitchMult, now + 0.026);

      clackGain.gain.setValueAtTime(0.001, now + 0.003);
      clackGain.gain.linearRampToValueAtTime(0.28 * (isKeyUp ? 0.65 : 1), now + 0.005);
      clackGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);

      clackOsc.connect(clackGain);
      clackGain.connect(this.masterGain);
      clackOsc.start(now + 0.003);
      clackOsc.stop(now + 0.036);
    } else {
      // 4. SILENT CLOUD (DAMPENED): Soft, muted pillowy thud for late-night typing
      const puffOsc = this.ctx.createOscillator();
      const puffFilter = this.ctx.createBiquadFilter();
      const puffGain = this.ctx.createGain();

      puffOsc.type = 'sine';
      puffOsc.frequency.setValueAtTime((isKeyUp ? 120 : 148) * pitchMult, now);
      puffOsc.frequency.exponentialRampToValueAtTime(52 * pitchMult, now + 0.028);

      puffFilter.type = 'lowpass';
      puffFilter.frequency.setValueAtTime(310 * jitter, now);

      puffGain.gain.setValueAtTime(0.001, now);
      puffGain.gain.linearRampToValueAtTime(0.24 * levelMult, now + 0.004);
      puffGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.036);

      puffOsc.connect(puffFilter);
      puffFilter.connect(puffGain);
      puffGain.connect(this.masterGain);
      puffOsc.start(now);
      puffOsc.stop(now + 0.04);
    }
  }

  // Soft confirmation chime for copying build spec or completing typing quote
  playChime() {
    this.init();
    if (!this.ctx || this.isMuted) return;

    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const start = now + i * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.32);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + 0.35);
    });
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

// ============================================================================
// 6. CUSTOM INLINE SVG ARTWORKS (LOGO, ARTISAN KEYCAPS, SWITCH CROSS-STEMS)
// ============================================================================
function StudioKeycapLogo({ accent, border }) {
  return (
    <svg viewBox="0 0 42 42" className="w-10 h-10 shrink-0">
      {/* 3D Keycap Skirt */}
      <rect
        x="4"
        y="6"
        width="34"
        height="32"
        rx="9"
        fill={accent}
        stroke={border}
        strokeWidth="2.4"
      />
      {/* Sculpted Top Dish */}
      <rect
        x="8"
        y="8"
        width="26"
        height="23"
        rx="6"
        fill="#FFFDF9"
        stroke={border}
        strokeWidth="2"
      />
      {/* Cute Cherry MX Cross-Stem Emblem */}
      <rect x="19" y="13" width="4" height="13" rx="1.5" fill={accent} />
      <rect x="14.5" y="17.5" width="13" height="4" rx="1.5" fill={accent} />
    </svg>
  );
}

function ArtisanEscSvg({ type = 'catPaw' }) {
  if (type === 'catPaw') {
    return (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-7 sm:h-7">
        {/* Main Paw Pad */}
        <path
          d="M 13 26 C 13 21, 27 21, 27 26 C 28 30, 24 32, 20 31 C 16 32, 12 30, 13 26 Z"
          fill="#FF9EB5"
          stroke="#4A2535"
          strokeWidth="1.8"
        />
        {/* 4 Toe Beans */}
        <ellipse cx="11.5" cy="18" rx="2.7" ry="3.6" transform="rotate(-18 11.5 18)" fill="#FF9EB5" stroke="#4A2535" strokeWidth="1.6" />
        <ellipse cx="17" cy="14" rx="2.7" ry="3.8" transform="rotate(-6 17 14)" fill="#FF9EB5" stroke="#4A2535" strokeWidth="1.6" />
        <ellipse cx="23" cy="14" rx="2.7" ry="3.8" transform="rotate(6 23 14)" fill="#FF9EB5" stroke="#4A2535" strokeWidth="1.6" />
        <ellipse cx="28.5" cy="18" rx="2.7" ry="3.6" transform="rotate(18 28.5 18)" fill="#FF9EB5" stroke="#4A2535" strokeWidth="1.6" />
      </svg>
    );
  }

  if (type === 'matchaCup') {
    return (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-7 sm:h-7">
        <path d="M 16 10 Q 14 7 16 5" fill="none" stroke="#6E9E6B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 23 10 Q 25 7 23 5" fill="none" stroke="#6E9E6B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 28 18 C 33 18, 33 26, 28 26" fill="none" stroke="#223026" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M 10 14 L 29 14 L 27 30 C 26.5 32.5, 24 34, 19.5 34 C 15 34, 12.5 32.5, 12 30 Z"
          fill="#FFFDF9"
          stroke="#223026"
          strokeWidth="2"
        />
        <ellipse cx="19.5" cy="14" rx="9.5" ry="3" fill="#7FB069" stroke="#223026" strokeWidth="1.8" />
        <circle cx="16.5" cy="23" r="1.3" fill="#223026" />
        <circle cx="22.5" cy="23" r="1.3" fill="#223026" />
        <path d="M 18 25.5 Q 19.5 27.5 21 25.5" fill="none" stroke="#223026" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'pixelHeart') {
    return (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-7 sm:h-7">
        <path
          d="M 10 12 H 16 V 15 H 24 V 12 H 30 V 15 H 33 V 22 H 30 V 25 H 27 V 28 H 24 V 31 H 16 V 28 H 13 V 25 H 10 V 22 H 7 V 15 H 10 Z"
          fill="#FB7185"
          stroke="#3D1E2B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="11" y="16" width="3" height="3" fill="#FFF1F2" />
      </svg>
    );
  }

  if (type === 'sleepyStar') {
    return (
      <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-7 sm:h-7">
        <path
          d="M 20 6 L 24.2 14.8 L 34 16.2 L 27 23 L 28.6 32.8 L 20 28.2 L 11.4 32.8 L 13 23 L 6 16.2 L 15.8 14.8 Z"
          fill="#FDE047"
          stroke="#2A2622"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 15.5 20 Q 17 18.2 18.5 20" fill="none" stroke="#2A2622" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 21.5 20 Q 23 18.2 24.5 20" fill="none" stroke="#2A2622" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="14" cy="22.5" rx="1.6" ry="1" fill="#FB7185" />
        <ellipse cx="26" cy="22.5" rx="1.6" ry="1" fill="#FB7185" />
      </svg>
    );
  }

  return null;
}

function SwitchCrossStemDiagram({ switchProfile, isDark }) {
  const strokeCol = isDark ? '#CBD5E1' : '#1E293B';
  return (
    <svg viewBox="0 0 84 84" className="w-16 h-16 shrink-0">
      {/* Translucent Top Housing */}
      <path
        d="M 22 36 L 28 24 H 56 L 62 36 Z"
        fill={switchProfile.housingColor}
        stroke={strokeCol}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Bottom Housing Base */}
      <rect
        x="18"
        y="36"
        width="48"
        height="34"
        rx="7"
        fill={switchProfile.housingColor}
        stroke={strokeCol}
        strokeWidth="2.2"
      />
      {/* Coiled Gold Spring inside Housing */}
      <path
        d="M 34 44 L 50 48 L 34 52 L 50 56 L 34 60 L 50 64"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Switch-Specific Internal Mechanism Detail */}
      {switchProfile.id === 'sakuraJade' && (
        /* Bronze Click Bar */
        <line
          x1="23"
          y1="43"
          x2="61"
          y2="43"
          stroke="#D97706"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {switchProfile.id === 'matchaPanda' && (
        /* Tactile Copper Leaf Bump */
        <path
          d="M 57 41 Q 51 49 57 57"
          fill="none"
          stroke="#EA580C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {switchProfile.id === 'silentCloud' && (
        /* Silicone Dampener Pads */
        <g>
          <rect x="24" y="38" width="6" height="4" rx="1.5" fill="#60A5FA" />
          <rect x="54" y="38" width="6" height="4" rx="1.5" fill="#60A5FA" />
        </g>
      )}
      {/* Protruding MX Cross-Stem Collar */}
      <rect
        x="32"
        y="10"
        width="20"
        height="15"
        rx="3"
        fill={switchProfile.stemColor}
        stroke={strokeCol}
        strokeWidth="2"
      />
      {/* MX "+" Cross Emblem */}
      <rect x="40.2" y="12.5" width="3.6" height="10" rx="1" fill={strokeCol} />
      <rect x="37" y="15.7" width="10" height="3.6" rx="1" fill={strokeCol} />
      {/* Gold Contact Pins at Bottom */}
      <rect x="29" y="70" width="4" height="7" rx="1" fill="#F59E0B" stroke={strokeCol} strokeWidth="1.4" />
      <rect x="51" y="70" width="4" height="7" rx="1" fill="#F59E0B" stroke={strokeCol} strokeWidth="1.4" />
    </svg>
  );
}

// ============================================================================
// 7. MAIN APPLICATION COMPONENT: KEYPOP STUDIO
// ============================================================================
export default function App() {
  const audioRef = useRef(null);
  if (!audioRef.current) {
    audioRef.current = new MechanicalSwitchAudioEngine();
  }

  // Persisted Keyboard Customization State
  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem('keypop_theme') || 'matchaMilk';
    } catch {
      return 'matchaMilk';
    }
  });

  const [switchId, setSwitchId] = useState(() => {
    try {
      return localStorage.getItem('keypop_switch') || 'creamyMilk';
    } catch {
      return 'creamyMilk';
    }
  });

  const [artisanEsc, setArtisanEsc] = useState(() => {
    try {
      return localStorage.getItem('keypop_artisan') || 'catPaw';
    } catch {
      return 'catPaw';
    }
  });

  const [caseFinishId, setCaseFinishId] = useState(() => {
    try {
      return localStorage.getItem('keypop_case') || 'frostedAcrylic';
    } catch {
      return 'frostedAcrylic';
    }
  });

  const [rgbMode, setRgbMode] = useState(() => {
    try {
      return localStorage.getItem('keypop_rgb') || 'softWarm';
    } catch {
      return 'softWarm';
    }
  });

  const [isMuted, setIsMuted] = useState(() => {
    try {
      return localStorage.getItem('keypop_muted') === 'true';
    } catch {
      return false;
    }
  });

  const [volume, setVolume] = useState(() => {
    try {
      const v = localStorage.getItem('keypop_volume');
      return v !== null ? parseFloat(v) : 0.85;
    } catch {
      return 0.85;
    }
  });

  const [totalKeystrokes, setTotalKeystrokes] = useState(() => {
    try {
      return Number(localStorage.getItem('keypop_strokes')) || 0;
    } catch {
      return 0;
    }
  });

  // Studio Mode: 'freeplay' | 'typing'
  const [studioMode, setStudioMode] = useState('freeplay');

  // Active Pressed Keys Map (key code -> boolean)
  const [pressedKeys, setPressedKeys] = useState({});

  // OLED Mini Screen Visualizer Pulse & Rolling WPM
  const [wavePulse, setWavePulse] = useState(0);
  const recentTimestampsRef = useRef([]);
  const [liveWpm, setLiveWpm] = useState(0);

  // Cozy Typing Test State
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [typedInput, setTypedInput] = useState('');
  const [testStartTime, setTestStartTime] = useState(null);
  const [testFinishStats, setTestFinishStats] = useState(null);

  // Export Build Spec Modal State
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [copiedSpec, setCopiedSpec] = useState(false);

  const theme = KEYCAP_THEMES[themeId] || KEYCAP_THEMES.matchaMilk;
  const activeSwitch = SWITCH_PROFILES[switchId] || SWITCH_PROFILES.creamyMilk;
  const caseFinish = CASE_FINISHES[caseFinishId] || CASE_FINISHES.frostedAcrylic;
  const targetQuote = TYPING_QUOTES[quoteIdx % TYPING_QUOTES.length];

  // Sync Audio Engine with Muted & Volume State
  useEffect(() => {
    audioRef.current.setMuted(isMuted);
    audioRef.current.setVolume(volume);
  }, [isMuted, volume]);

  // Persist Preferences in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('keypop_theme', themeId);
      localStorage.setItem('keypop_switch', switchId);
      localStorage.setItem('keypop_artisan', artisanEsc);
      localStorage.setItem('keypop_case', caseFinishId);
      localStorage.setItem('keypop_rgb', rgbMode);
      localStorage.setItem('keypop_muted', String(isMuted));
      localStorage.setItem('keypop_volume', String(volume));
      localStorage.setItem('keypop_strokes', String(totalKeystrokes));
    } catch {}
  }, [
    themeId,
    switchId,
    artisanEsc,
    caseFinishId,
    rgbMode,
    isMuted,
    volume,
    totalKeystrokes,
  ]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.dispose();
      }
    };
  }, []);

  // Rolling WPM decay interval for Free Play OLED readout
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      recentTimestampsRef.current = recentTimestampsRef.current.filter(
        (ts) => now - ts < 6000
      );
      const count = recentTimestampsRef.current.length;
      // 5 chars = 1 word; over 6 seconds window -> * 10 = per minute
      const wpm = Math.round((count / 5) * 10);
      setLiveWpm(wpm);
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // Process character input when in Cozy Typing Test mode
  const handleTypingTestInput = useCallback(
    (charOrAction) => {
      if (studioMode !== 'typing' || testFinishStats) return;

      if (charOrAction === 'BACKSPACE') {
        setTypedInput((prev) => prev.slice(0, -1));
        return;
      }

      if (typeof charOrAction === 'string' && charOrAction.length === 1) {
        const now = Date.now();
        const startedAt = testStartTime || now;
        if (!testStartTime) {
          setTestStartTime(now);
        }

        setTypedInput((prev) => {
          if (prev.length >= targetQuote.length) return prev;
          const next = prev + charOrAction;

          if (next.length === targetQuote.length) {
            const elapsedMinutes = Math.max((now - startedAt) / 60000, 0.02);
            let correctCount = 0;
            for (let i = 0; i < targetQuote.length; i++) {
              if (next[i] === targetQuote[i]) correctCount++;
            }
            const finalWpm = Math.round(next.length / 5 / elapsedMinutes);
            const finalAcc = Math.round(
              (correctCount / targetQuote.length) * 100
            );
            setTestFinishStats({ wpm: finalWpm, accuracy: finalAcc });
            audioRef.current.playChime();
          }

          return next;
        });
      }
    },
    [studioMode, testFinishStats, testStartTime, targetQuote]
  );

  // Unified Key Down & Key Up Trigger (works for BOTH physical keyboard and on-screen pointer)
  const triggerKeyDown = useCallback(
    (keyObj, typedCharOverride = null) => {
      if (!keyObj) return;

      const sizeScale = keyObj.isSpace
        ? 0.76
        : keyObj.isStabilized
        ? 0.88
        : 1.0;

      audioRef.current.playSwitch(switchId, false, sizeScale);

      setPressedKeys((prev) => ({ ...prev, [keyObj.code]: true }));
      setTotalKeystrokes((c) => c + 1);
      setWavePulse((p) => p + 1);

      const now = Date.now();
      recentTimestampsRef.current.push(now);
      const activeCount = recentTimestampsRef.current.filter(
        (ts) => now - ts < 6000
      ).length;
      setLiveWpm(Math.round((activeCount / 5) * 10));

      // Feed into Cozy Typing Test if active
      if (studioMode === 'typing') {
        if (keyObj.code === 'Backspace') {
          handleTypingTestInput('BACKSPACE');
        } else if (typedCharOverride) {
          handleTypingTestInput(typedCharOverride);
        } else if (keyObj.char) {
          const isShiftHeld = Boolean(
            pressedKeys.ShiftLeft || pressedKeys.ShiftRight
          );
          const ch =
            isShiftHeld && keyObj.shiftChar ? keyObj.shiftChar : keyObj.char;
          handleTypingTestInput(ch);
        }
      }
    },
    [switchId, studioMode, handleTypingTestInput, pressedKeys]
  );

  const triggerKeyUp = useCallback(
    (keyObj) => {
      if (!keyObj) return;
      const sizeScale = keyObj.isSpace
        ? 0.76
        : keyObj.isStabilized
        ? 0.88
        : 1.0;

      audioRef.current.playSwitch(switchId, true, sizeScale);
      setPressedKeys((prev) => {
        if (!prev[keyObj.code]) return prev;
        const next = { ...prev };
        delete next[keyObj.code];
        return next;
      });
    },
    [switchId]
  );

  // Physical Keyboard Listeners (window keydown / keyup)
  useEffect(() => {
    const codeLookup = {};
    KEYBOARD_ROWS.forEach((row) => {
      row.forEach((k) => {
        codeLookup[k.code] = k;
      });
    });

    const handleWindowKeyDown = (e) => {
      if (isExportOpen) return;
      if (e.repeat) return;

      // Normalize MetaRight -> MetaLeft so Windows/Command key animates cleanly
      const normalizedCode = e.code === 'MetaRight' ? 'MetaLeft' : e.code;
      const keyObj = codeLookup[normalizedCode];

      if (keyObj) {
        if (
          e.code === 'Space' ||
          e.code === 'Tab' ||
          e.code === 'ArrowUp' ||
          e.code === 'ArrowDown'
        ) {
          e.preventDefault();
        }
        const printable =
          e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey
            ? e.key
            : null;
        triggerKeyDown(keyObj, printable);
      }
    };

    const handleWindowKeyUp = (e) => {
      const normalizedCode = e.code === 'MetaRight' ? 'MetaLeft' : e.code;
      const keyObj = codeLookup[normalizedCode];
      if (keyObj) {
        triggerKeyUp(keyObj);
      }
    };

    const handleWindowBlur = () => {
      setPressedKeys({});
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    window.addEventListener('keyup', handleWindowKeyUp);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('keydown', handleWindowKeyDown);
      window.removeEventListener('keyup', handleWindowKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isExportOpen, triggerKeyDown, triggerKeyUp]);

  // Reset / Cycle Typing Quote
  const handleNewQuote = () => {
    audioRef.current.playSwitch(switchId, false, 0.9);
    setQuoteIdx((idx) => (idx + 1) % TYPING_QUOTES.length);
    setTypedInput('');
    setTestStartTime(null);
    setTestFinishStats(null);
  };

  // Live Typing Test Metrics
  const liveTypingMetrics = (() => {
    if (testFinishStats) return testFinishStats;
    if (!testStartTime || typedInput.length === 0) {
      return { wpm: 0, accuracy: 100 };
    }
    const elapsedMins = Math.max((Date.now() - testStartTime) / 60000, 0.015);
    let correct = 0;
    for (let i = 0; i < typedInput.length; i++) {
      if (typedInput[i] === targetQuote[i]) correct++;
    }
    return {
      wpm: Math.round(typedInput.length / 5 / elapsedMins),
      accuracy: Math.round((correct / typedInput.length) * 100),
    };
  })();

  // Build Spec Summary Text for Copy
  const artisanLabel =
    ARTISAN_OPTIONS.find((a) => a.id === artisanEsc)?.name || 'Cat Paw';
  const rgbLabel =
    RGB_MODES.find((r) => r.id === rgbMode)?.name || 'Soft Warm';

  const buildSpecSummaryText = `⌨️ KeyPop Studio — Custom 65% Build Spec
• Layout: 65% Compact Mechanical (68 Keys + OLED Status)
• Keycap Colorway: ${theme.name}
• Switch Profile: ${activeSwitch.name} (${activeSwitch.specs})
• Artisan Esc Keycap: ${artisanLabel}
• Case Finish: ${caseFinish.name}
• RGB Underglow: ${rgbLabel}
• Total Keystrokes Tested: ${totalKeystrokes.toLocaleString()}`;

  const handleCopyBuildSpec = async () => {
    try {
      await navigator.clipboard.writeText(buildSpecSummaryText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = buildSpecSummaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    audioRef.current.playChime();
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 2200);
  };

  // Helper to render keycap icons
  const renderKeyIcon = (iconName) => {
    switch (iconName) {
      case 'backspace':
        return <Delete className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
      case 'enter':
        return <CornerDownLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
      case 'up':
        return <ArrowUp className="w-3.5 h-3.5" />;
      case 'down':
        return <ArrowDown className="w-3.5 h-3.5" />;
      case 'left':
        return <ArrowLeft className="w-3.5 h-3.5" />;
      case 'right':
        return <ArrowRight className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col transition-colors duration-300"
      style={{
        backgroundColor: theme.pageBg,
        color: theme.panelInk,
        fontFamily:
          "'Plus Jakarta Sans', 'Nunito', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* Embedded Typography & Tactile Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

        .font-mono-kbd {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
          font-variant-numeric: tabular-nums;
        }

        @keyframes rgbPastelShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes oledWaveBounce {
          0% { transform: scaleY(0.35); }
          45% { transform: scaleY(1); }
          100% { transform: scaleY(0.3); }
        }

        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.94) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        .rgb-pastel-glow {
          background: linear-gradient(90deg, #FDA4AF, #FDE047, #86EFAC, #7DD3FC, #C4B5FD, #FDA4AF);
          background-size: 240% 240%;
          animation: rgbPastelShift 6s ease infinite;
        }

        .oled-bar-bounce {
          transform-origin: bottom;
          animation: oledWaveBounce 0.34s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .modal-pop {
          animation: modalPop 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        input[type='range'].kbd-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 999px;
          outline: none;
          cursor: pointer;
        }
        input[type='range'].kbd-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: var(--thumb-bg, #5D805A);
          border: 2px solid var(--thumb-border, #223026);
          cursor: pointer;
        }
      `}</style>

      {/* ====================================================================
          1. TOP STUDIO HEADER
         ==================================================================== */}
      <header
        className="sticky top-0 z-30 px-4 sm:px-6 py-3 transition-colors duration-300"
        style={{
          backgroundColor: theme.panelBg,
          borderBottom: `2px solid ${theme.panelBorder}`,
        }}
      >
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Custom Keycap Logo + Title + 65% Badge */}
          <div className="flex items-center gap-3">
            <StudioKeycapLogo
              accent={theme.uiAccent}
              border={theme.panelBorder}
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight leading-none">
                  KeyPop Studio
                </h1>
                <span
                  className="text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: theme.panelSubtle,
                    border: `1.5px solid ${theme.panelBorder}`,
                  }}
                >
                  65% Custom Sound Lab
                </span>
              </div>
              <p
                className="text-[11px] font-semibold hidden sm:block mt-0.5"
                style={{ color: theme.panelMuted }}
              >
                Type on your physical keyboard or tap keycaps below
              </p>
            </div>
          </div>

          {/* Center: Mode Switcher Pills */}
          <div
            className="flex items-center p-1 rounded-2xl gap-1"
            style={{
              backgroundColor: theme.panelSubtle,
              border: `2px solid ${theme.panelBorder}`,
            }}
            role="group"
            aria-label="Studio Mode Switcher"
          >
            <button
              type="button"
              onClick={() => {
                audioRef.current.playSwitch(switchId, false, 0.9);
                setStudioMode('freeplay');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all active:scale-95 cursor-pointer"
              style={{
                backgroundColor:
                  studioMode === 'freeplay' ? theme.uiAccent : 'transparent',
                color:
                  studioMode === 'freeplay'
                    ? theme.uiAccentText
                    : theme.panelInk,
              }}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>Free Play & Sound Lab</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioRef.current.playSwitch(switchId, false, 0.9);
                setStudioMode('typing');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all active:scale-95 cursor-pointer"
              style={{
                backgroundColor:
                  studioMode === 'typing' ? theme.uiAccent : 'transparent',
                color:
                  studioMode === 'typing'
                    ? theme.uiAccentText
                    : theme.panelInk,
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Cozy Typing Test (WPM)</span>
            </button>
          </div>

          {/* Right: Master Mute + Volume Slider + Export Build Spec */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-2xl"
              style={{
                backgroundColor: theme.panelSubtle,
                border: `2px solid ${theme.panelBorder}`,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  const next = !isMuted;
                  setIsMuted(next);
                  if (!next) {
                    setTimeout(
                      () => audioRef.current.playSwitch(switchId, false, 1),
                      20
                    );
                  }
                }}
                className="p-1 rounded-lg hover:bg-black/10 transition-colors cursor-pointer"
                aria-label={isMuted ? 'Unmute switch audio' : 'Mute switch audio'}
                title={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-rose-500" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Master switch volume"
                className="kbd-slider w-16 sm:w-20 hidden sm:block"
                style={{
                  '--thumb-bg': theme.uiAccent,
                  '--thumb-border': theme.panelBorder,
                  background: `linear-gradient(to right, ${theme.uiAccent} 0%, ${
                    theme.uiAccent
                  } ${(isMuted ? 0 : volume) * 100}%, rgba(128,128,128,0.25) ${
                    (isMuted ? 0 : volume) * 100
                  }%, rgba(128,128,128,0.25) 100%)`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                audioRef.current.playChime();
                setIsExportOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold transition-all hover:brightness-105 active:scale-95 cursor-pointer"
              style={{
                backgroundColor: theme.uiAccent,
                color: theme.uiAccentText,
                border: `2px solid ${theme.panelBorder}`,
                boxShadow: `0 3px 0 ${theme.panelBorder}`,
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Export Build Spec</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. MAIN STUDIO WORKSPACE
         ==================================================================== */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-3 sm:px-6 py-5 sm:py-7 flex flex-col gap-6">
        {/* ==================================================================
            COZY TYPING TEST (WPM) DRAWER (Visible in Typing Mode)
           ================================================================== */}
        {studioMode === 'typing' && (
          <section
            className="modal-pop rounded-3xl p-5 sm:p-6 transition-all"
            style={{
              backgroundColor: theme.panelBg,
              border: `2px solid ${theme.panelBorder}`,
              boxShadow: `0 4px 0 ${theme.panelBorder}`,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold"
                  style={{
                    backgroundColor: theme.panelSubtle,
                    border: `1.5px solid ${theme.panelBorder}`,
                  }}
                >
                  <Zap
                    className="w-3.5 h-3.5"
                    style={{ color: theme.uiAccent }}
                  />
                  <span>Cozy Typing Test</span>
                </span>
                <span
                  className="text-xs font-semibold hidden sm:inline"
                  style={{ color: theme.panelMuted }}
                >
                  Type the quote below using your keyboard or on-screen keys
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className="font-mono-kbd px-3 py-1 rounded-xl text-xs font-extrabold"
                  style={{
                    backgroundColor: theme.panelSubtle,
                    border: `1.5px solid ${theme.panelBorder}`,
                  }}
                >
                  {liveTypingMetrics.wpm} WPM
                </div>
                <div
                  className="font-mono-kbd px-3 py-1 rounded-xl text-xs font-extrabold"
                  style={{
                    backgroundColor: theme.panelSubtle,
                    border: `1.5px solid ${theme.panelBorder}`,
                  }}
                >
                  {liveTypingMetrics.accuracy}% ACC
                </div>
                <button
                  type="button"
                  onClick={handleNewQuote}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-extrabold transition-transform active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: theme.uiAccent,
                    color: theme.uiAccentText,
                    border: `1.5px solid ${theme.panelBorder}`,
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>New Quote</span>
                </button>
              </div>
            </div>

            {/* Interactive Quote Character Stream */}
            <div
              className="font-mono-kbd rounded-2xl p-4 sm:p-5 text-base sm:text-xl leading-relaxed tracking-wide select-none"
              style={{
                backgroundColor: theme.panelSubtle,
                border: `2px solid ${theme.panelBorder}`,
              }}
            >
              {targetQuote.split('').map((char, index) => {
                const isTyped = index < typedInput.length;
                const isCorrect = isTyped && typedInput[index] === char;
                const isCurrent = index === typedInput.length;

                let charColor = theme.panelMuted;
                let charBg = 'transparent';
                if (isTyped) {
                  charColor = isCorrect
                    ? theme.isDark
                      ? '#4ADE80'
                      : '#15803D'
                    : '#F43F5E';
                  if (!isCorrect) {
                    charBg = 'rgba(244, 63, 94, 0.16)';
                  }
                }

                return (
                  <span
                    key={index}
                    className={`rounded px-[1px] transition-colors ${
                      isCurrent ? 'underline decoration-2 underline-offset-4' : ''
                    }`}
                    style={{
                      color: isCurrent ? theme.panelInk : charColor,
                      backgroundColor: isCurrent
                        ? 'rgba(139, 92, 246, 0.22)'
                        : charBg,
                      textDecorationColor: theme.uiAccent,
                    }}
                  >
                    {char}
                  </span>
                );
              })}
            </div>

            {/* Completion Banner */}
            {testFinishStats && (
              <div
                className="modal-pop mt-3 px-4 py-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold"
                style={{
                  backgroundColor: theme.uiAccent,
                  color: theme.uiAccentText,
                  border: `2px solid ${theme.panelBorder}`,
                }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    Quote Complete! Speed: {testFinishStats.wpm} WPM • Accuracy:{' '}
                    {testFinishStats.accuracy}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleNewQuote}
                  className="px-3 py-1 rounded-xl bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
                >
                  Next Quote →
                </button>
              </div>
            )}
          </section>
        )}

        {/* ==================================================================
            3. CENTERPIECE: SCULPTED 65% MECHANICAL KEYBOARD ON COZY DESKMAT
           ================================================================== */}
        <section
          className="relative rounded-[34px] p-4 sm:p-8 lg:p-10 flex flex-col items-center justify-center transition-all duration-300 overflow-x-auto"
          style={{
            ...theme.deskmatStyle,
            border: `2px solid ${theme.panelBorder}`,
            boxShadow: `0 6px 0 ${theme.panelBorder}`,
          }}
        >
          {/* Stitched Deskmat Inner Border */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[26px]"
            style={{
              border: `2px dashed ${theme.deskmatStitch}`,
            }}
          />

          {/* Keyboard Wrapper with Optional RGB Underglow Halo */}
          <div className="relative w-full max-w-[960px] my-1">
            {/* RGB Underglow Emitter Layer */}
            {rgbMode !== 'off' && (
              <div
                className={`pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[32px] blur-xl opacity-85 transition-opacity duration-300 ${
                  rgbMode === 'pastelRainbow' ? 'rgb-pastel-glow' : ''
                }`}
                style={
                  rgbMode === 'softWarm'
                    ? {
                        background:
                          'radial-gradient(ellipse at center, rgba(255, 190, 120, 0.78) 0%, rgba(251, 146, 60, 0.35) 65%, transparent 100%)',
                      }
                    : undefined
                }
              />
            )}

            {/* Sculpted 65% Keyboard Chassis */}
            <div
              className="relative rounded-[26px] p-3 sm:p-4 transition-all duration-300"
              style={caseFinish.chassisStyle}
            >
              {/* Top Bezel Bar: Studio Badge + Cute OLED Mini Status Screen */}
              <div className="flex items-center justify-between gap-3 px-1.5 pb-2.5 sm:pb-3">
                {/* Left CNC Brass/Acrylic Accent Strip */}
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeSwitch.accentColor }}
                  />
                  <span
                    className="font-mono-kbd text-[10px] sm:text-xs font-extrabold tracking-widest uppercase"
                    style={{
                      color:
                        caseFinishId === 'anodizedAluminum'
                          ? '#E2E8F0'
                          : '#2A2622',
                    }}
                  >
                    KEYPOP • 65
                  </span>
                </div>

                {/* CUTE OLED MINI STATUS SCREEN (TOP-RIGHT CORNER) */}
                <div
                  className="flex items-center gap-3 sm:gap-4 px-3 py-1.5 rounded-xl border-2"
                  style={{
                    backgroundColor: '#0B0F17',
                    borderColor:
                      caseFinishId === 'anodizedAluminum'
                        ? '#64748B'
                        : '#262B36',
                    boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.85)',
                  }}
                >
                  {/* Active Switch + Bouncing Sound Wave Visualizer */}
                  <div className="flex items-center gap-2">
                    <div
                      key={wavePulse}
                      className="flex items-end gap-[2.5px] h-4 w-5"
                      aria-hidden="true"
                    >
                      {[0.65, 1, 0.8, 0.95, 0.55].map((h, i) => (
                        <span
                          key={i}
                          className={`w-[2.5px] rounded-full ${
                            wavePulse > 0 ? 'oled-bar-bounce' : ''
                          }`}
                          style={{
                            height: `${Math.round(h * 14)}px`,
                            backgroundColor: '#67E8F9',
                            animationDelay: `${i * 25}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="leading-none">
                      <div className="font-mono-kbd text-[9px] text-slate-400 uppercase">
                        Switch
                      </div>
                      <div className="font-mono-kbd text-[11px] font-bold text-cyan-300 truncate max-w-[92px] sm:max-w-[120px]">
                        {activeSwitch.name}
                      </div>
                    </div>
                  </div>

                  <div className="w-[1px] h-5 bg-slate-700" />

                  {/* Live Keystroke Counter & WPM */}
                  <div className="flex items-center gap-2.5 font-mono-kbd">
                    <div className="leading-none">
                      <div className="text-[9px] text-slate-400 uppercase">
                        Hits
                      </div>
                      <div className="text-[11px] font-bold text-amber-300">
                        {totalKeystrokes.toLocaleString()}
                      </div>
                    </div>
                    <div className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-extrabold text-emerald-300">
                      {studioMode === 'typing' ? liveTypingMetrics.wpm : liveWpm}{' '}
                      WPM
                    </div>
                  </div>
                </div>
              </div>

              {/* Inner Switch Plate & 5-Row 65% Keycap Matrix */}
              <div
                className="rounded-2xl p-1.5 sm:p-2.5 flex flex-col gap-1.5 sm:gap-2 min-w-[660px]"
                style={{
                  backgroundColor: caseFinish.plateBg,
                }}
              >
                {KEYBOARD_ROWS.map((row, rowIdx) => (
                  <div key={rowIdx} className="flex items-stretch gap-1 sm:gap-1.5">
                    {row.map((keyObj) => {
                      const isPressed = Boolean(pressedKeys[keyObj.code]);

                      let capBg = theme.alphaBg;
                      let capSkirt = theme.alphaSkirt;
                      let capText = theme.alphaText;

                      if (keyObj.role === 'mod') {
                        capBg = theme.modBg;
                        capSkirt = theme.modSkirt;
                        capText = theme.modText;
                      } else if (keyObj.role === 'accent') {
                        capBg = theme.accentBg;
                        capSkirt = theme.accentSkirt;
                        capText = theme.accentText;
                      }

                      const showArtisan =
                        keyObj.isArtisan && artisanEsc !== 'standard';

                      return (
                        <button
                          key={keyObj.code}
                          type="button"
                          tabIndex={-1}
                          onPointerDown={(e) => {
                            e.preventDefault();
                            triggerKeyDown(keyObj);
                          }}
                          onPointerUp={() => triggerKeyUp(keyObj)}
                          onPointerLeave={() => {
                            if (isPressed) triggerKeyUp(keyObj);
                          }}
                          style={{
                            flexGrow: keyObj.w,
                            flexBasis: 0,
                            backgroundColor: capSkirt,
                            transform: isPressed
                              ? 'translateY(3px)'
                              : 'translateY(0px)',
                            boxShadow: isPressed
                              ? '0 1px 0 rgba(0,0,0,0.35)'
                              : '0 4px 0 rgba(0,0,0,0.32)',
                          }}
                          className="group relative h-11 sm:h-13 rounded-xl p-[2px] pb-[5px] transition-transform duration-75 select-none cursor-pointer focus:outline-none"
                          aria-label={keyObj.label || 'Spacebar'}
                        >
                          {/* Sculpted Top Keycap Dish */}
                          <div
                            className="w-full h-full rounded-[9px] flex flex-col items-center justify-center relative px-1.5 transition-colors"
                            style={{
                              backgroundColor: capBg,
                              color: capText,
                              boxShadow:
                                'inset 0 1px 1px rgba(255,255,255,0.45)',
                            }}
                          >
                            {showArtisan ? (
                              <ArtisanEscSvg type={artisanEsc} />
                            ) : keyObj.sub ? (
                              <div className="w-full h-full flex flex-col justify-between py-0.5 leading-none">
                                <span className="text-[9px] sm:text-[10px] font-bold opacity-75 self-start">
                                  {keyObj.sub}
                                </span>
                                <span className="text-xs sm:text-sm font-extrabold self-end">
                                  {keyObj.label}
                                </span>
                              </div>
                            ) : keyObj.icon ? (
                              <div className="flex items-center gap-1">
                                {renderKeyIcon(keyObj.icon)}
                                {keyObj.w >= 2 && (
                                  <span className="text-[10px] sm:text-xs font-extrabold hidden md:inline">
                                    {keyObj.label}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span
                                className={`${
                                  keyObj.w > 1
                                    ? 'text-[10px] sm:text-xs'
                                    : 'text-xs sm:text-sm'
                                } font-extrabold tracking-tight`}
                              >
                                {keyObj.label}
                              </span>
                            )}

                            {/* Tactile Homing Bar on F & J */}
                            {keyObj.homing && (
                              <span
                                className="w-3 h-[2px] rounded-full absolute bottom-1 opacity-60"
                                style={{ backgroundColor: capText }}
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            4. STUDIO CUSTOMIZER DECK (SWITCHES, THEMES, CASE & ARTISAN ESC)
           ================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 6 COLS: 4 REALISTIC MECHANICAL SWITCH PROFILES */}
          <section
            className="lg:col-span-6 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300"
            style={{
              backgroundColor: theme.panelBg,
              border: `2px solid ${theme.panelBorder}`,
              boxShadow: `0 4px 0 ${theme.panelBorder}`,
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Sliders
                  className="w-4 h-4"
                  style={{ color: theme.uiAccent }}
                />
                <h2 className="text-sm sm:text-base font-black tracking-tight">
                  Switch Acoustic Profiles
                </h2>
              </div>
              <span
                className="text-[11px] font-bold"
                style={{ color: theme.panelMuted }}
              >
                Click to audition switch
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.values(SWITCH_PROFILES).map((sw) => {
                const selected = switchId === sw.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => {
                      setSwitchId(sw.id);
                      audioRef.current.playSwitch(sw.id, false, 1.0);
                      setWavePulse((p) => p + 1);
                    }}
                    className="rounded-2xl p-3.5 text-left flex items-center gap-3 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                    style={{
                      backgroundColor: selected
                        ? theme.panelSubtle
                        : 'transparent',
                      border: selected
                        ? `2.5px solid ${theme.uiAccent}`
                        : `2px solid ${theme.panelBorder}`,
                      boxShadow: selected
                        ? `0 3px 0 ${theme.panelBorder}`
                        : 'none',
                    }}
                  >
                    <SwitchCrossStemDiagram
                      switchProfile={sw}
                      isDark={theme.isDark}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-black truncate">
                          {sw.name}
                        </span>
                        {selected && (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: theme.uiAccent }}
                          />
                        )}
                      </div>
                      <div
                        className="text-[11px] font-extrabold mt-0.5"
                        style={{ color: theme.uiAccent }}
                      >
                        {sw.specs}
                      </div>
                      <p
                        className="text-[11px] font-semibold mt-1 line-clamp-2 leading-snug"
                        style={{ color: theme.panelMuted }}
                      >
                        {sw.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* RIGHT 6 COLS: KEYCAP COLORWAYS + ARTISAN ESC + CASE & RGB */}
          <section
            className="lg:col-span-6 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-300"
            style={{
              backgroundColor: theme.panelBg,
              border: `2px solid ${theme.panelBorder}`,
              boxShadow: `0 4px 0 ${theme.panelBorder}`,
            }}
          >
            {/* 4 Keycap Colorway Themes */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Palette
                    className="w-4 h-4"
                    style={{ color: theme.uiAccent }}
                  />
                  <h2 className="text-sm sm:text-base font-black tracking-tight">
                    Keycap Colorway & Deskmat
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {Object.values(KEYCAP_THEMES).map((t) => {
                  const selected = themeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setThemeId(t.id);
                        audioRef.current.playSwitch(switchId, false, 0.95);
                      }}
                      className="rounded-2xl p-2.5 text-left transition-all duration-150 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? theme.panelSubtle
                          : 'transparent',
                        border: selected
                          ? `2.5px solid ${theme.uiAccent}`
                          : `2px solid ${theme.panelBorder}`,
                      }}
                    >
                      {/* Mini 3-Cap Palette Preview Swatch */}
                      <div className="flex items-center gap-1 mb-2">
                        <span
                          className="w-5 h-5 rounded-md border"
                          style={{
                            backgroundColor: t.alphaBg,
                            borderColor: t.panelBorder,
                          }}
                        />
                        <span
                          className="w-5 h-5 rounded-md border"
                          style={{
                            backgroundColor: t.modBg,
                            borderColor: t.panelBorder,
                          }}
                        />
                        <span
                          className="w-5 h-5 rounded-md border"
                          style={{
                            backgroundColor: t.accentBg,
                            borderColor: t.panelBorder,
                          }}
                        />
                      </div>
                      <div className="text-xs font-black truncate">
                        {t.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cute Artisan Esc Keycap Selector */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Sparkles
                  className="w-4 h-4"
                  style={{ color: theme.uiAccent }}
                />
                <h3 className="text-xs sm:text-sm font-black">
                  Cute Artisan Esc Keycap
                </h3>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {ARTISAN_OPTIONS.map((art) => {
                  const selected = artisanEsc === art.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => {
                        setArtisanEsc(art.id);
                        audioRef.current.playSwitch(switchId, false, 1.05);
                      }}
                      className="rounded-2xl py-2 px-1.5 flex flex-col items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? theme.panelSubtle
                          : 'transparent',
                        border: selected
                          ? `2.5px solid ${theme.uiAccent}`
                          : `2px solid ${theme.panelBorder}`,
                      }}
                    >
                      <div className="h-7 flex items-center justify-center">
                        {art.id === 'standard' ? (
                          <span className="text-xs font-black">Esc</span>
                        ) : (
                          <ArtisanEscSvg type={art.id} />
                        )}
                      </div>
                      <span className="text-[10px] font-extrabold truncate max-w-full">
                        {art.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Case Finish + RGB Underglow Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Case Finish Selector */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Layers
                    className="w-3.5 h-3.5"
                    style={{ color: theme.uiAccent }}
                  />
                  <span className="text-xs font-black">Case Finish</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {Object.values(CASE_FINISHES).map((cf) => {
                    const selected = caseFinishId === cf.id;
                    return (
                      <button
                        key={cf.id}
                        type="button"
                        onClick={() => {
                          setCaseFinishId(cf.id);
                          audioRef.current.playSwitch(switchId, false, 0.9);
                        }}
                        className="py-2 px-2 rounded-xl text-[11px] font-extrabold leading-tight text-center transition-all active:scale-95 cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? theme.uiAccent
                            : theme.panelSubtle,
                          color: selected
                            ? theme.uiAccentText
                            : theme.panelInk,
                          border: `1.5px solid ${theme.panelBorder}`,
                        }}
                      >
                        {cf.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RGB Underglow Toggle */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Sparkles
                    className="w-3.5 h-3.5"
                    style={{ color: theme.uiAccent }}
                  />
                  <span className="text-xs font-black">RGB Underglow</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {RGB_MODES.map((rgb) => {
                    const selected = rgbMode === rgb.id;
                    return (
                      <button
                        key={rgb.id}
                        type="button"
                        onClick={() => {
                          setRgbMode(rgb.id);
                          audioRef.current.playSwitch(switchId, false, 1.0);
                        }}
                        className="py-2 px-2 rounded-xl text-[11px] font-extrabold leading-tight text-center transition-all active:scale-95 cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? theme.uiAccent
                            : theme.panelSubtle,
                          color: selected
                            ? theme.uiAccentText
                            : theme.panelInk,
                          border: `1.5px solid ${theme.panelBorder}`,
                        }}
                      >
                        {rgb.name.replace('Pastel ', '')}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* ====================================================================
          5. EXPORT BUILD SPEC MODAL
         ==================================================================== */}
      {isExportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          onClick={() => setIsExportOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-pop w-full max-w-lg rounded-3xl p-6 sm:p-7"
            style={{
              backgroundColor: theme.panelBg,
              color: theme.panelInk,
              border: `2px solid ${theme.panelBorder}`,
              boxShadow: `0 6px 0 ${theme.panelBorder}`,
            }}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <StudioKeycapLogo
                  accent={theme.uiAccent}
                  border={theme.panelBorder}
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight">
                    Custom Build Spec Sheet
                  </h2>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: theme.panelMuted }}
                  >
                    Your personalized KeyPop Studio 65% configuration
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsExportOpen(false)}
                className="p-2 rounded-2xl transition-transform active:scale-95 cursor-pointer"
                style={{
                  backgroundColor: theme.panelSubtle,
                  border: `2px solid ${theme.panelBorder}`,
                }}
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Build Spec Summary Grid */}
            <div
              className="rounded-2xl p-4 space-y-2.5 text-xs sm:text-sm"
              style={{
                backgroundColor: theme.panelSubtle,
                border: `2px solid ${theme.panelBorder}`,
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">Form Factor</span>
                <span className="font-black">65% Compact (68 Keys + OLED)</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">Keycap Set</span>
                <span className="font-black">{theme.name}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">Switch Profile</span>
                <span className="font-black">
                  {activeSwitch.name} ({activeSwitch.typeLabel})
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">Artisan Esc</span>
                <span className="font-black">{artisanLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">Case Material</span>
                <span className="font-black">{caseFinish.name}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <span className="font-bold opacity-75">RGB Underglow</span>
                <span className="font-black">{rgbLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold opacity-75 flex items-center gap-1.5">
                  <Award
                    className="w-4 h-4"
                    style={{ color: theme.uiAccent }}
                  />
                  Total Keystrokes
                </span>
                <span className="font-mono-kbd font-black">
                  {totalKeystrokes.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Copy Build Summary Action */}
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCopyBuildSpec}
                className="w-full py-3 px-5 rounded-2xl text-sm font-black inline-flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                style={{
                  backgroundColor: copiedSpec ? '#10B981' : theme.uiAccent,
                  color: copiedSpec ? '#FFFFFF' : theme.uiAccentText,
                  border: `2px solid ${theme.panelBorder}`,
                  boxShadow: `0 3px 0 ${theme.panelBorder}`,
                }}
              >
                {copiedSpec ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.8]" />
                    <span>Copied Build Summary!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Build Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}