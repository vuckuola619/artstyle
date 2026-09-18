/**
 * ArtStyle Studio — Social Media Content Generator Controller
 * Orchestrates prompt parsing, multi-scene story sequencing, kinetic captions,
 * TikTok/Reels safe-zone validation, and automated video rendering.
 */

import { ArtRenderer } from './engine/renderer.js';
import { STYLES } from './engine/styles.js';
import { SUBJECTS } from './engine/subjects.js';
import { parsePrompt } from './engine/prompt_parser.js';
import { sound } from './engine/audio.js';
import { VideoRecorder } from './engine/recorder.js';
import { buildStorySequence, generateCustomStoryFromPrompt, STORY_TEMPLATES } from './engine/story_engine.js';
import { captions } from './engine/captions.js';

// Random Prompt Inspirations
const SURPRISE_PROMPTS = [
  'Fakta tersembunyi naga purba komodo Indonesia',
  'Kisah mengharukan induk orangutan mengasuh bayinya di kanopi Kalimantan',
  'Misteri 32 alur erosi Gunung Batok dan kawah aktif Bromo',
  'Rahasia arsitektur Candi Borobudur dibangun 2 juta balok batu tanpa semen',
  'Legenda 7 layar perahu kayu Phinisi suku Bugis di Raja Ampat',
  'Kode sakral rahasia 17/8/19/45 bulu Garuda Pancasila kemerdekaan RI'
];

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('artCanvas');
  const renderer = new ArtRenderer(canvas);
  const recorder = new VideoRecorder(canvas);

  // State
  let currentDurationSec = 30;
  let currentStory = buildStorySequence('komodo', currentDurationSec);
  renderer.setStory(currentStory);
  renderer.start();

  // Elements
  const promptInput = document.getElementById('promptInput');
  const generateBtn = document.getElementById('generateBtn');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const presetChips = document.querySelectorAll('.chip');
  const styleCards = document.querySelectorAll('.style-card');
  const aspectButtons = document.querySelectorAll('#aspectRatioGroup .segment');
  const durationButtons = document.querySelectorAll('#durationGroup .segment');
  const canvasFrame = document.getElementById('canvasFrame');

  const safeZoneToggle = document.getElementById('safeZoneToggle');
  const captionsToggle = document.getElementById('captionsToggle');
  const storyScenesList = document.getElementById('storyScenesList');
  const sceneCountBadge = document.getElementById('sceneCountBadge');
  const recommendedCaption = document.getElementById('recommendedCaption');
  const copyCaptionBtn = document.getElementById('copyCaptionBtn');

  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const restartBtn = document.getElementById('restartBtn');
  const timeScrubber = document.getElementById('timeScrubber');
  const currentTimeEl = document.getElementById('currentTime');
  const totalTimeEl = document.getElementById('totalTime');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioIcon = document.getElementById('audioIcon');

  const snapshotBtn = document.getElementById('snapshotBtn');
  const renderVideoBtn = document.getElementById('renderVideoBtn');

  // Render Modal
  const renderModal = document.getElementById('renderModal');
  const renderProgressBar = document.getElementById('renderProgressBar');
  const renderStatusText = document.getElementById('renderStatusText');
  const renderPercentText = document.getElementById('renderPercentText');

  const activeSceneTitle = document.getElementById('activeSceneTitle');
  const activeSceneSub = document.getElementById('activeSceneSub');
  const activeStyleBadge = document.getElementById('activeStyleBadge');
  const activeAspectBadge = document.getElementById('activeAspectBadge');

  const galleryCards = document.querySelectorAll('.gallery-card');

  // --- Storyboard & Script Sync ---
  function updateStoryUI() {
    if (!currentStory) return;

    // Header & scene labels
    activeSceneTitle.textContent = currentStory.title;
    sceneCountBadge.textContent = `${currentStory.scenes.length} Adegan`;

    // Caption & Hashtags for creator
    const firstHook = currentStory.scenes[0]?.text || '';
    const hashtags = currentStory.hashtags || '#ArtStyle #Nusantara #TikTokPintar #ReelsID';
    recommendedCaption.textContent = `${firstHook} Tonton sampai habis untuk fakta mengejutkannya! ${hashtags}`;

    // Populate editable scenes list
    storyScenesList.innerHTML = '';
    currentStory.scenes.forEach((sc, idx) => {
      const card = document.createElement('div');
      card.className = 'scene-card';
      card.dataset.sceneIndex = idx;

      card.innerHTML = `
        <div class="scene-meta">
          <span class="scene-tag ${sc.type}">Scene ${idx + 1}: ${sc.type.toUpperCase()}</span>
          <span class="scene-dur">${(sc.startMs / 1000).toFixed(1)}s - ${(sc.endMs / 1000).toFixed(1)}s (${(sc.durationMs / 1000).toFixed(1)}s)</span>
        </div>
        <textarea class="scene-text-input" placeholder="Teks takarir adegan...">${sc.text}</textarea>
      `;

      // Allow creator to edit caption in real-time
      const textarea = card.querySelector('textarea');
      textarea.addEventListener('input', (e) => {
        sc.text = e.target.value;
      });

      // Clicking card jumps to scene start
      card.addEventListener('click', (e) => {
        if (e.target.tagName !== 'TEXTAREA') {
          renderer.seek(sc.startMs);
          timeScrubber.value = sc.startMs;
        }
      });

      storyScenesList.appendChild(card);
    });

    // Update timeline max
    timeScrubber.max = currentStory.totalDurationMs;
    const totalSec = Math.floor(currentStory.totalDurationMs / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    totalTimeEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // --- Prompt / Story Generation ---
  function applyPromptOrTemplate(text) {
    if (!text) return;
    const parsed = parsePrompt(text);

    let templateKey = parsed.subjectId;
    if (STORY_TEMPLATES[templateKey]) {
      currentStory = buildStorySequence(templateKey, currentDurationSec);
    } else {
      currentStory = generateCustomStoryFromPrompt(text, currentDurationSec);
    }

    renderer.setStory(currentStory);

    // Update Subject & Style
    if (parsed.subjectId) {
      renderer.setSubject(parsed.subjectId);
      presetChips.forEach(c => {
        c.classList.toggle('active', c.dataset.subject === parsed.subjectId);
      });
    }

    if (parsed.styleId) {
      setActiveStyle(parsed.styleId);
    } else if (currentStory.defaultStyle) {
      setActiveStyle(currentStory.defaultStyle);
    }

    updateStoryUI();
    updateHeaderLabels();
  }

  generateBtn.addEventListener('click', () => {
    applyPromptOrTemplate(promptInput.value);
  });

  promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      applyPromptOrTemplate(promptInput.value);
    }
  });

  surpriseBtn.addEventListener('click', () => {
    const randomPrompt = SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)];
    promptInput.value = randomPrompt;
    applyPromptOrTemplate(randomPrompt);
  });

  // Preset Chips
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const subjectId = chip.dataset.subject;
      presetChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      if (STORY_TEMPLATES[subjectId]) {
        promptInput.value = STORY_TEMPLATES[subjectId].title;
        applyPromptOrTemplate(promptInput.value);
      }
    });
  });

  // --- Duration Switcher ---
  durationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const dur = Number(btn.dataset.dur);
      durationButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentDurationSec = dur;
      if (currentStory) {
        if (STORY_TEMPLATES[currentStory.templateId]) {
          currentStory = buildStorySequence(currentStory.templateId, currentDurationSec);
        } else {
          currentStory = generateCustomStoryFromPrompt(currentStory.title, currentDurationSec);
        }
        renderer.setStory(currentStory);
        updateStoryUI();
      }
    });
  });

  // --- Style Selector ---
  function setActiveStyle(styleId) {
    if (!STYLES[styleId]) return;
    renderer.setStyle(styleId);

    styleCards.forEach(card => {
      card.classList.toggle('active', card.dataset.style === styleId);
    });

    updateHeaderLabels();
  }

  styleCards.forEach(card => {
    card.addEventListener('click', () => {
      const styleId = card.dataset.style;
      setActiveStyle(styleId);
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

  // --- Creator Overlays ---
  safeZoneToggle.addEventListener('change', (e) => {
    captions.setSafeZoneVisible(e.target.checked);
    renderer.renderFrame(renderer.time);
  });

  captionsToggle.addEventListener('change', (e) => {
    renderer.toggleCaptions(e.target.checked);
  });

  // Copy Caption Button
  copyCaptionBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(recommendedCaption.textContent).then(() => {
      copyCaptionBtn.textContent = '✓ Tersalin!';
      setTimeout(() => { copyCaptionBtn.textContent = 'Salin Teks'; }, 2000);
    });
  });

  // --- Playback Controls ---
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

  // Synchronize time scrubber & highlight active scene card
  setInterval(() => {
    if (renderer.isPlaying) {
      const curMs = renderer.time % (currentStory ? currentStory.totalDurationMs : 30000);
      const sec = Math.floor(curMs / 1000) % 60;
      const min = Math.floor(curMs / 60000);
      currentTimeEl.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
      timeScrubber.value = curMs;

      // Update scene subtitle indicator
      if (currentStory && currentStory.scenes) {
        currentStory.scenes.forEach((sc, idx) => {
          const isCurrent = curMs >= sc.startMs && curMs < sc.endMs;
          const card = storyScenesList.children[idx];
          if (card) card.classList.toggle('active', isCurrent);
          if (isCurrent) {
            activeSceneSub.textContent = `Scene ${idx + 1}/${currentStory.scenes.length} • ${sc.type.toUpperCase()}`;
          }
        });
      }
    }
  }, 100);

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

  // --- Thumbnail Snapshot ---
  snapshotBtn.addEventListener('click', () => {
    const sub = renderer.currentSubjectId;
    const sty = renderer.currentStyleId;
    recorder.takeSnapshot(`artstyle-cover-${sub}-${sty}-${Date.now()}.png`);
  });

  // --- Master Video Content Render ---
  renderVideoBtn.addEventListener('click', async () => {
    // Disable safe-zone red guide during final recording
    const prevSafeZone = captions.showSafeZoneGuide;
    captions.setSafeZoneVisible(false);

    renderModal.classList.add('show');
    renderProgressBar.style.width = '0%';
    renderStatusText.textContent = 'Menyiapkan engine render frame...';
    renderPercentText.textContent = '0%';

    await recorder.renderStoryVideo(
      renderer,
      currentStory,
      currentDurationSec,
      (progress) => {
        renderProgressBar.style.width = `${progress.percent}%`;
        renderPercentText.textContent = `${progress.percent}%`;
        renderStatusText.textContent = `Merender frame ${progress.frame}/${progress.totalFrames} (${progress.currentTimeSec}s)...`;
      },
      () => {
        renderProgressBar.style.width = '100%';
        renderPercentText.textContent = '100%';
        renderStatusText.textContent = '✨ Selesai! Mengunduh file video...';
        setTimeout(() => {
          renderModal.classList.remove('show');
          captions.setSafeZoneVisible(prevSafeZone);
        }, 1200);
      }
    );
  });

  // --- Gallery Cards Click ---
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const sub = card.dataset.subject;
      const sty = card.dataset.style;
      if (sub && STORY_TEMPLATES[sub]) {
        promptInput.value = STORY_TEMPLATES[sub].title;
        applyPromptOrTemplate(promptInput.value);
      }
      if (sty) setActiveStyle(sty);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  function updateHeaderLabels() {
    const sty = STYLES[renderer.currentStyleId];
    if (sty) activeStyleBadge.textContent = sty.name;
  }

  // Initial setup
  updateStoryUI();
  updateHeaderLabels();
});
