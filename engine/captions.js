/**
 * ArtStyle Studio — Kinetic Captions & Safe Zone Engine
 * Renders animated word-by-word subtitles and validates TikTok/Reels safe zones.
 */

export class CaptionsRenderer {
  constructor() {
    this.showSafeZoneGuide = false;
    this.captionStyle = 'tiktok_pill'; // 'tiktok_pill' | 'editorial' | 'minimal'
  }

  setSafeZoneVisible(visible) {
    this.showSafeZoneGuide = visible;
  }

  setCaptionStyle(style) {
    this.captionStyle = style;
  }

  /**
   * Draws TikTok / Reels Safe Zone Overlay Guides
   */
  drawSafeZoneGuide(ctx, w, h, ar = '9:16') {
    if (!this.showSafeZoneGuide || ar !== '9:16') return;

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 60, 60, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);

    // Top danger zone (Search bar, following/for you tabs)
    const topDanger = h * 0.12;
    ctx.fillStyle = 'rgba(255, 60, 60, 0.08)';
    ctx.fillRect(0, 0, w, topDanger);
    ctx.strokeRect(0, 0, w, topDanger);

    // Right danger zone (Avatar, Like, Comment, Bookmark, Share buttons)
    const rightDangerW = w * 0.18;
    const rightDangerX = w - rightDangerW;
    ctx.fillRect(rightDangerX, topDanger, rightDangerW, h * 0.66);
    ctx.strokeRect(rightDangerX, topDanger, rightDangerW, h * 0.66);

    // Bottom danger zone (Username, sound title, progress bar)
    const bottomDangerH = h * 0.22;
    const bottomDangerY = h - bottomDangerH;
    ctx.fillRect(0, bottomDangerY, w, bottomDangerH);
    ctx.strokeRect(0, bottomDangerY, w, bottomDangerH);

    // Safe Zone Label
    ctx.setLineDash([]);
    ctx.fillStyle = '#FF4D4D';
    ctx.font = 'bold 16px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TIKTOK / REELS SAFE ZONE (1080 x 1920)', w * 0.5, topDanger + 30);
    ctx.restore();
  }

  /**
   * Renders kinetic animated caption with karaoke word highlight
   */
  drawCaptions(ctx, w, h, fullText, sceneProgress = 0, styleTheme = 'anthropic') {
    if (!fullText) return;

    ctx.save();
    const words = fullText.split(' ');
    const activeWordIndex = Math.min(
      words.length - 1,
      Math.floor(sceneProgress * words.length * 1.05)
    );

    // Position in lower third of canvas (inside safe zone: ~72% height)
    const posY = h * 0.72;
    const maxLineW = Math.min(w * 0.78, 800);

    // Font setup
    const fontSize = Math.max(20, Math.round(w * 0.038));
    ctx.font = `700 ${fontSize}px "Nunito", "Geist", -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Wrap words into 1 or 2 lines
    const lines = [];
    let curLine = [];
    words.forEach((word) => {
      const testLine = [...curLine, word].join(' ');
      const m = ctx.measureText(testLine);
      if (m.width > maxLineW && curLine.length > 0) {
        lines.push(curLine);
        curLine = [word];
      } else {
        curLine.push(word);
      }
    });
    if (curLine.length > 0) lines.push(curLine);

    // Calculate vertical block height
    const lineH = fontSize * 1.5;
    const blockH = lines.length * lineH + 24;
    const blockW = maxLineW + 40;
    const blockX = (w - blockW) * 0.5;
    const blockY = posY - blockH * 0.5;

    // Draw frosted black pill background
    ctx.fillStyle = 'rgba(12, 14, 18, 0.88)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, blockX, blockY, blockW, blockH, 20, true, true);

    // Render Words with Active Highlight
    let wordCounter = 0;
    lines.forEach((lineWords, lineIdx) => {
      const lineY = blockY + 20 + lineIdx * lineH + fontSize * 0.5;

      // Measure total line width to center it
      const lineStr = lineWords.join(' ');
      const lineTotalW = ctx.measureText(lineStr).width;
      let curX = (w - lineTotalW) * 0.5;

      lineWords.forEach((word) => {
        const wordW = ctx.measureText(word + ' ').width;
        const isCurrent = wordCounter === activeWordIndex;
        const isPast = wordCounter < activeWordIndex;

        if (isCurrent) {
          // Highlight active word (TikTok Neon Yellow / Bright Cyan)
          ctx.save();
          const bounce = 1.08;
          ctx.translate(curX + wordW * 0.45, lineY);
          ctx.scale(bounce, bounce);
          ctx.translate(-(curX + wordW * 0.45), -lineY);

          ctx.fillStyle = '#FFE600'; // Viral TikTok Yellow
          ctx.shadowColor = 'rgba(255, 230, 0, 0.6)';
          ctx.shadowBlur = 14;
          ctx.fillText(word, curX + wordW * 0.45, lineY);
          ctx.restore();
        } else if (isPast) {
          // Already spoken words (Bright clean white)
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(word, curX + wordW * 0.45, lineY);
        } else {
          // Upcoming words (Dim translucent white)
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.fillText(word, curX + wordW * 0.45, lineY);
        }

        curX += wordW;
        wordCounter++;
      });
    });

    ctx.restore();
  }
}

function drawRoundedRect(ctx, x, y, width, height, radius, fill = false, stroke = true) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

export const captions = new CaptionsRenderer();
