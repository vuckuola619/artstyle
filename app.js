/**
 * ArtStyle Studio — Application Controller
 * Orchestrates UI interactions, style selection, canvas rendering,
 * prompt parsing, audio synthesizer, and video recording.
 */

import { ArtRenderer } from './engine/renderer.js';
import { STYLES } from './engine/styles.js';
import { SUBJECTS } from './engine/subjects.js';
import { parsePrompt } from './engine/prompt_parser.js';
import { sound } from './engine/audio.js';
import { VideoRecorder } from './engine/recorder.js';

// Random Prompt Inspirations
const SURPRISE_PROMPTS = [
  'Komodo dragon stalking across volcanic island sand with active forked tongue',
  'Wise orangutan mother cradling cute baby on tropical ironwood branch',
  'Sunrise over Tengger caldera with active steaming Bromo crater and Semeru ash plume',
  'Sacred 8th-century Borobudur temple with bell stupas and seated Buddha in meditation',
  'Bugis Phinisi schooner with 7 billowing sails cutting through Raja Ampat karst seas',
  'Garuda Pancasila sovereign eagle with 17/8/19/45 feathers and Bhinneka Tunggal Ika banner',
  'Adorable tiny tarsier with massive saucer eyes and delicate bat ears clinging to bamboo'
];

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('artCanvas');
  const renderer = new ArtRenderer(canvas);
  const recorder = new VideoRecorder(canvas);

  // Start rendering loop
  renderer.start();

  // Elements
  const promptInput = document.getElementById('promptInput');
  const generateBtn = document.getElementById('generateBtn');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const presetChips = document.querySelectorAll('.chip');
  const styleCards = document.querySelectorAll('.style-card');
  const aspectButtons = document.querySelectorAll('#aspectRatioGroup .segment');
  const canvasFrame = document.getElementById('canvasFrame');
  const colorButtons = document.querySelectorAll('.color-btn');
  const palettePickerSection = document.getElementById('paletteControlGroup');

  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const restartBtn = document.getElementById('restartBtn');
  const timeScrubber = document.getElementById('timeScrubber');
  const currentTimeEl = document.getElementById('currentTime');
  const totalTimeEl = document.getElementById('totalTime');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioIcon = document.getElementById('audioIcon');

  const snapshotBtn = document.getElementById('snapshotBtn');
  const recordBtn = document.getElementById('recordBtn');
  const recordIcon = document.getElementById('recordIcon');

  const activeSceneTitle = document.getElementById('activeSceneTitle');
  const activeSceneSub = document.getElementById('activeSceneSub');
  const activeStyleBadge = document.getElementById('activeStyleBadge');
  const activeAspectBadge = document.getElementById('activeAspectBadge');

  const galleryCards = document.querySelectorAll('.gallery-card');

  // --- Prompt Generation ---
  function applyPrompt(text) {
    if (!text) return;
    const parsed = parsePrompt(text);

    // Update Subject
    if (parsed.subjectId) {
      renderer.setSubject(parsed.subjectId);
      presetChips.forEach(c => {
        c.classList.toggle('active', c.dataset.subject === parsed.subjectId);
      });
    }

    // Update Style (if detected)
    if (parsed.styleId) {
      setActiveStyle(parsed.styleId);
    }

    // Update Palette
    if (parsed.paletteIdx !== undefined) {
      renderer.setPaletteIndex(parsed.paletteIdx);
      colorButtons.forEach((b, idx) => {
        b.classList.toggle('active', idx === parsed.paletteIdx);
      });
    }

    // Update Scene Titles
    renderer.setText(parsed.title, parsed.subtitle);
    updateHeaderLabels();
  }

  generateBtn.addEventListener('click', () => {
    applyPrompt(promptInput.value);
  });

  promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      applyPrompt(promptInput.value);
    }
  });

  surpriseBtn.addEventListener('click', () => {
    const randomPrompt = SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)];
    promptInput.value = randomPrompt;
    applyPrompt(randomPrompt);
  });

  // Preset Chips
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const subjectId = chip.dataset.subject;
      presetChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      renderer.setSubject(subjectId);
      if (SUBJECTS[subjectId]) {
        promptInput.value = SUBJECTS[subjectId].defaultPrompt;
      }
      updateHeaderLabels();
    });
  });

  // --- Style Selector ---
  function setActiveStyle(styleId) {
    if (!STYLES[styleId]) return;
    renderer.setStyle(styleId);

    styleCards.forEach(card => {
      card.classList.toggle('active', card.dataset.style === styleId);
    });

    // Show/hide palette selector
    if (styleId === 'anthropic') {
      palettePickerSection.style.display = 'block';
    } else {
      palettePickerSection.style.display = 'none';
    }

    updateHeaderLabels();
  }

  styleCards.forEach(card => {
    card.addEventListener('click', () => {
      const styleId = card.dataset.style;
      setActiveStyle(styleId);
    });
  });

  // Color Palette Picker
  colorButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      colorButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderer.setPaletteIndex(idx);
    });
  });

  // --- Aspect Ratio Switcher ---
  aspectButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const ar = btn.dataset.ar;
      aspectButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      canvasFrame.className = `canvas-frame aspect-${ar.replace(':', '-')}`;
      renderer.setAspectRatio(ar);

      if (ar === '9:16') activeAspectBadge.textContent = '9:16 (1080x1920)';
      else if (ar === '16:9') activeAspectBadge.textContent = '16:9 (1920x1080)';
      else activeAspectBadge.textContent = '1:1 (1200x1200)';
    });
  });

  // --- Playback & Timeline Controls ---
  playPauseBtn.addEventListener('click', () => {
    if (renderer.isPlaying) {
      renderer.pause();
      playIcon.textContent = '▶️';
    } else {
      renderer.start();
      playIcon.textContent = '⏸️';
    }
  });

  restartBtn.addEventListener('click', () => {
    renderer.seek(0);
    timeScrubber.value = 0;
  });

  timeScrubber.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    renderer.seek(val);
  });

  // Timer updater
  setInterval(() => {
    if (renderer.isPlaying) {
      const sec = Math.floor(renderer.time / 1000) % 60;
      const min = Math.floor(renderer.time / 60000);
      currentTimeEl.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
      timeScrubber.value = (renderer.time % 60000);
    }
  }, 250);

  // Audio Gamelan Toggle
  let audioActive = false;
  audioToggleBtn.addEventListener('click', () => {
    if (!audioActive) {
      sound.start(76);
      audioActive = true;
      audioIcon.textContent = '🔊';
    } else {
      const muted = sound.toggleMute();
      audioIcon.textContent = muted ? '🔇' : '🔊';
    }
  });

  // --- Exporter ---
  snapshotBtn.addEventListener('click', () => {
    const sub = renderer.currentSubjectId;
    const sty = renderer.currentStyleId;
    recorder.takeSnapshot(`artstyle-${sub}-${sty}-${Date.now()}.png`);
  });

  let isRecording = false;
  recordBtn.addEventListener('click', () => {
    if (!isRecording) {
      recorder.startRecording(30);
      isRecording = true;
      recordBtn.classList.remove('btn-accent');
      recordBtn.classList.add('btn-primary');
      recordIcon.textContent = '⏹️ Hentikan & Unduh Video';
    } else {
      recorder.stopRecording();
      isRecording = false;
      recordBtn.classList.remove('btn-primary');
      recordBtn.classList.add('btn-accent');
      recordIcon.textContent = '⏺️ Rekam Video';
    }
  });

  // --- Gallery Cards ---
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const sub = card.dataset.subject;
      const sty = card.dataset.style;
      if (sub) {
        renderer.setSubject(sub);
        presetChips.forEach(c => c.classList.toggle('active', c.dataset.subject === sub));
        if (SUBJECTS[sub]) promptInput.value = SUBJECTS[sub].defaultPrompt;
      }
      if (sty) {
        setActiveStyle(sty);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  function updateHeaderLabels() {
    const sub = SUBJECTS[renderer.currentSubjectId];
    const sty = STYLES[renderer.currentStyleId];
    if (sub) {
      activeSceneTitle.textContent = renderer.customTitle || sub.title;
      activeSceneSub.textContent = renderer.customSubtitle || sub.subtitle;
    }
    if (sty) {
      activeStyleBadge.textContent = sty.name;
    }
  }

  // Initial label sync
  updateHeaderLabels();
});
