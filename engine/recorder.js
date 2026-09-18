/**
 * ArtStyle Studio — Canvas Video Recorder & Exact Frame Exporter
 * Provides frame snapshots (PNG), real-time recording, and
 * frame-by-frame exact-timing export with progress callbacks.
 */

export class VideoRecorder {
  constructor(canvas) {
    this.canvas = canvas;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.isRecording = false;
  }

  startRecording(fps = 30) {
    if (this.isRecording) return;
    this.recordedChunks = [];

    const stream = this.canvas.captureStream(fps);
    let mimeType = 'video/webm;codecs=vp9';
    if (!MediaRecorder.isTypeSupported(mimeType)) {
      mimeType = 'video/webm';
    }

    try {
      this.mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 10000000 // 10 Mbps high quality
      });

      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.recordedChunks.push(e.data);
        }
      };

      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.recordedChunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `artstyle-content-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }, 300);
      };

      this.mediaRecorder.start(100);
      this.isRecording = true;
    } catch (err) {
      console.error('MediaRecorder error:', err);
      alert('Perekaman video tidak didukung oleh browser ini.');
    }
  }

  stopRecording() {
    if (!this.isRecording || !this.mediaRecorder) return;
    this.mediaRecorder.stop();
    this.isRecording = false;
  }

  takeSnapshot(filename = 'artstyle-frame.png') {
    const dataUrl = this.canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  /**
   * Exact-frame automated video render for story with progress modal
   */
  async renderStoryVideo(renderer, story, totalDurationSec = 15, onProgress, onComplete) {
    const wasPlaying = renderer.isPlaying;
    renderer.pause();

    const fps = 30;
    const totalFrames = Math.round(totalDurationSec * fps);
    const frameIntervalMs = 1000 / fps;

    this.recordedChunks = [];
    const stream = this.canvas.captureStream(fps);
    let mimeType = 'video/webm;codecs=vp9';
    if (!MediaRecorder.isTypeSupported(mimeType)) {
      mimeType = 'video/webm';
    }

    const recorder = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: 12000000 // 12 Mbps crystal clear
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(this.recordedChunks, { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `artstyle-tiktok-${story.templateId || 'video'}-${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 400);

      if (wasPlaying) renderer.start();
      if (onComplete) onComplete();
    };

    recorder.start();

    // Render frame by frame
    for (let f = 0; f < totalFrames; f++) {
      const currentTimeMs = f * frameIntervalMs;
      renderer.seek(currentTimeMs);

      // Report progress
      const percent = Math.round(((f + 1) / totalFrames) * 100);
      if (onProgress) {
        onProgress({
          frame: f + 1,
          totalFrames,
          percent,
          currentTimeSec: (currentTimeMs / 1000).toFixed(1)
        });
      }

      // Small delay to allow canvas buffer to draw to captureStream
      await new Promise(r => setTimeout(r, 16));
    }

    recorder.stop();
  }
}
