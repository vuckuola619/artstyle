/**
 * ArtStyle Studio — Core Procedural Canvas 2D Renderer
 * Supports both continuous single-scene playback and
 * multi-scene narrative storylines with dynamic camera zoom/pan,
 * kinetic subtitles, and TikTok safe zone validation.
 */

import { STYLES } from './styles.js';
import { SUBJECTS } from './subjects.js';
import { captions } from './captions.js';

export class ArtRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Current State
    this.aspectRatio = '9:16'; // '9:16' | '16:9' | '1:1'
    this.currentStyleId = 'anthropic';
    this.currentSubjectId = 'komodo';
    this.paletteIdx = 0;
    this.customTitle = '';
    this.customSubtitle = '';

    // Storyline Mode
    this.currentStory = null;
    this.showCaptions = true;

    // Playback State
    this.isPlaying = true;
    this.time = 0; // in milliseconds
    this.lastTimestamp = 0;
    this.animationFrameId = null;

    // Dimensions
    this.logicalWidth = 1080;
    this.logicalHeight = 1920;

    this.updateDimensions();
  }

  setAspectRatio(ratio = '9:16') {
    this.aspectRatio = ratio;
    this.updateDimensions();
    this.renderFrame(this.time);
  }

  updateDimensions() {
    if (this.aspectRatio === '9:16') {
      this.logicalWidth = 1080;
      this.logicalHeight = 1920;
    } else if (this.aspectRatio === '16:9') {
      this.logicalWidth = 1920;
      this.logicalHeight = 1080;
    } else {
      // 1:1 Square
      this.logicalWidth = 1200;
      this.logicalHeight = 1200;
    }

    this.canvas.width = this.logicalWidth;
    this.canvas.height = this.logicalHeight;
  }

  setStyle(styleId) {
    if (STYLES[styleId]) {
      this.currentStyleId = styleId;
      this.renderFrame(this.time);
    }
  }

  setSubject(subjectId) {
    if (SUBJECTS[subjectId]) {
      this.currentSubjectId = subjectId;
      const sub = SUBJECTS[subjectId];
      this.customTitle = sub.title;
      this.customSubtitle = sub.subtitle;
      this.renderFrame(this.time);
    }
  }

  setPaletteIndex(idx) {
    this.paletteIdx = idx;
    this.renderFrame(this.time);
  }

  setText(title, subtitle) {
    this.customTitle = title;
    this.customSubtitle = subtitle;
    this.renderFrame(this.time);
  }

  setStory(story) {
    this.currentStory = story;
    if (story && story.subjectId && SUBJECTS[story.subjectId]) {
      this.currentSubjectId = story.subjectId;
    }
    this.seek(0);
  }

  clearStory() {
    this.currentStory = null;
    this.renderFrame(this.time);
  }

  toggleCaptions(visible) {
    this.showCaptions = visible;
    this.renderFrame(this.time);
  }

  start() {
    this.isPlaying = true;
    this.lastTimestamp = performance.now();
    this.loop = (now) => {
      if (!this.isPlaying) return;
      const dt = now - this.lastTimestamp;
      this.lastTimestamp = now;
      this.time += dt;

      // Wrap around story duration if active
      if (this.currentStory && this.currentStory.totalDurationMs) {
        if (this.time >= this.currentStory.totalDurationMs) {
          this.time = this.time % this.currentStory.totalDurationMs;
        }
      }

      this.renderFrame(this.time);
      this.animationFrameId = requestAnimationFrame(this.loop);
    };
    this.animationFrameId = requestAnimationFrame(this.loop);
  }

  pause() {
    this.isPlaying = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  seek(timeMs) {
    this.time = timeMs;
    this.renderFrame(this.time);
  }

  renderFrame(t = 0) {
    const ctx = this.ctx;
    const w = this.logicalWidth;
    const h = this.logicalHeight;

    const style = STYLES[this.currentStyleId] || STYLES.anthropic;
    const subject = SUBJECTS[this.currentSubjectId] || SUBJECTS.komodo;

    ctx.clearRect(0, 0, w, h);

    // 1. Determine Story Scene & Camera Transform
    let currentScene = null;
    let sceneProgress = 0;
    let cameraZoom = 1.0;
    let cameraPanX = 0;
    let cameraPanY = 0;

    if (this.currentStory && this.currentStory.scenes) {
      const loopTime = t % this.currentStory.totalDurationMs;
      for (const sc of this.currentStory.scenes) {
        if (loopTime >= sc.startMs && loopTime < sc.endMs) {
          currentScene = sc;
          sceneProgress = (loopTime - sc.startMs) / sc.durationMs;
          break;
        }
      }
      if (!currentScene && this.currentStory.scenes.length > 0) {
        currentScene = this.currentStory.scenes[this.currentStory.scenes.length - 1];
        sceneProgress = 1.0;
      }

      if (currentScene && currentScene.camera) {
        const ease = easeInOutCubic(sceneProgress);
        const zStart = currentScene.camera.zoomStart || 1.0;
        const zEnd = currentScene.camera.zoomEnd || 1.0;
        cameraZoom = zStart + (zEnd - zStart) * ease;
        cameraPanX = (currentScene.camera.panX || 0) * ease;
        cameraPanY = (currentScene.camera.panY || 0) * ease;
      }
    }

    // 2. Draw Style Background Layer (Static Full Frame)
    if (style.drawBackground) {
      style.drawBackground(ctx, w, h, t, this.paletteIdx);
    }

    // 3. Camera Context for Carrier & Subject
    ctx.save();
    ctx.translate(w * 0.5 + cameraPanX, h * 0.48 + cameraPanY);
    ctx.scale(cameraZoom, cameraZoom);
    ctx.translate(-w * 0.5, -h * 0.48);

    // Draw Style Carrier Layer (e.g. Anthropic ivory blob)
    if (style.hasCarrierShape && style.drawCarrier) {
      style.drawCarrier(ctx, w, h, t, 1);
    }

    // Draw High-Definition Procedural Subject Layer
    if (subject.draw) {
      subject.draw(ctx, w, h, t, style);
    }
    ctx.restore();

    // 4. Draw Typography & Border Decorations
    const title = (currentScene ? currentScene.subtitle : null) || this.customTitle || subject.title || '';
    const subtitle = this.customSubtitle || subject.subtitle || '';
    if (style.drawDecoration) {
      style.drawDecoration(ctx, w, h, t, title, subtitle);
    }

    // 5. Draw Kinetic Subtitles / Captions (TikTok Safe Zone)
    if (this.showCaptions && currentScene && currentScene.text) {
      captions.drawCaptions(ctx, w, h, currentScene.text, sceneProgress, this.currentStyleId);
    }

    // 6. Draw Safe Zone Guide Overlay (if active in preview mode)
    captions.drawSafeZoneGuide(ctx, w, h, this.aspectRatio);
  }
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
