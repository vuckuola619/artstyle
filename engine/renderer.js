/**
 * ArtStyle Studio — Core Procedural Canvas 2D Renderer
 * Manages rendering pipeline, aspect ratios, animation loop, and styles.
 */

import { STYLES } from './styles.js';
import { SUBJECTS } from './subjects.js';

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

    // Set internal canvas resolution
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

  start() {
    this.isPlaying = true;
    this.lastTimestamp = performance.now();
    this.loop = (now) => {
      if (!this.isPlaying) return;
      const dt = now - this.lastTimestamp;
      this.lastTimestamp = now;
      this.time += dt;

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

    // 1. Draw Style Background Layer
    if (style.drawBackground) {
      style.drawBackground(ctx, w, h, t, this.paletteIdx);
    }

    // 2. Draw Style Carrier Layer (if style uses one, e.g. Anthropic ivory blob)
    if (style.hasCarrierShape && style.drawCarrier) {
      style.drawCarrier(ctx, w, h, t, 1);
    }

    // 3. Draw High-Definition Procedural Subject Layer
    if (subject.draw) {
      subject.draw(ctx, w, h, t, style);
    }

    // 4. Draw Typography & Border Decorations
    const title = this.customTitle || subject.title || '';
    const subtitle = this.customSubtitle || subject.subtitle || '';
    if (style.drawDecoration) {
      style.drawDecoration(ctx, w, h, t, title, subtitle);
    }
  }
}
