/**
 * ArtStyle Studio — Visual Styles Definition
 * Supports 6 distinct aesthetic engines:
 * 1. anthropic - Official 3-Layer Algorithmic Art (Zeyan Liu spec)
 * 2. lithograph - 19th Century Natural History Lithograph / Copperplate
 * 3. storybook - Cute Storybook & TikTok Illustrated Manuscript
 * 4. ukiyo_e - Japanese Woodblock Print (Moku-hanga)
 * 5. blueprint - Technical Cyanotype & Architectural Schematic
 * 6. linocut - Monochrome Relief Block Print & Risograph
 */

export const STYLES = {
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic Algorithmic',
    tagline: 'Official 3-Layer Minimalist Vector-Ink Art',
    description: 'Full-frame opaque accent field, organic undulating ivory (#FAF9F5) carrier, and bold near-black (#141413) gestural contours with solid black feature dots.',
    accentColors: [
      { name: 'Cactus', hex: '#BCD1CA' },
      { name: 'Heather', hex: '#CBCADB' },
      { name: 'Clay', hex: '#D97757' },
      { name: 'Sky', hex: '#6A9BCC' },
      { name: 'Oat', hex: '#E3DACC' },
      { name: 'Coral', hex: '#EBCECE' },
      { name: 'Fig', hex: '#C46686' },
      { name: 'Olive', hex: '#788C5D' }
    ],
    carrierColor: '#FAF9F5',
    inkColor: '#141413',
    lineCap: 'round',
    lineJoin: 'round',
    baseStrokeWidth: 7.0,
    hasCarrierShape: true,
    hasFineHatching: false,
    hasTextureNoise: false,
    fontFamily: '"Newsreader", "Geist", "Georgia", serif',
    drawBackground(ctx, w, h, t, paletteIdx = 0) {
      const pal = this.accentColors[paletteIdx % this.accentColors.length];
      ctx.fillStyle = pal.hex;
      ctx.fillRect(0, 0, w, h);
    },
    drawCarrier(ctx, w, h, t, pointsSeed = 1) {
      ctx.save();
      ctx.fillStyle = this.carrierColor;
      ctx.beginPath();
      
      const cx = w * 0.5;
      const cy = h * 0.48;
      const rx = w * 0.42;
      const ry = h * 0.38;
      
      const numPts = 12;
      for (let i = 0; i < numPts; i++) {
        const ang = (i / numPts) * Math.PI * 2;
        const n = Math.sin(ang * 2.5 + pointsSeed + t * 0.0003) * 0.08 +
                  Math.cos(ang * 3.7 + pointsSeed * 1.5) * 0.05;
        const r1 = rx * (1 + n);
        const r2 = ry * (1 + n * 0.8);
        const px = cx + Math.cos(ang) * r1;
        const py = cy + Math.sin(ang) * r2;
        if (i === 0) ctx.moveTo(px, py);
        else {
          const prevAng = ((i - 0.5) / numPts) * Math.PI * 2;
          const cpx = cx + Math.cos(prevAng) * (r1 * 1.05);
          const cpy = cy + Math.sin(prevAng) * (r2 * 1.05);
          ctx.quadraticCurveTo(cpx, cpy, px, py);
        }
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      ctx.fillStyle = this.inkColor;
      ctx.font = `600 ${Math.max(16, Math.round(w * 0.024))}px "Newsreader", "Georgia", serif`;
      ctx.textAlign = 'center';
      ctx.letterSpacing = '1px';
      if (title) {
        ctx.fillText(title.toUpperCase(), w * 0.5, h * 0.88);
      }
      if (subtitle) {
        ctx.font = `400 ${Math.max(12, Math.round(w * 0.016))}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        ctx.fillStyle = 'rgba(20, 20, 19, 0.7)';
        ctx.fillText(subtitle, w * 0.5, h * 0.915);
      }
      ctx.restore();
    }
  },

  lithograph: {
    id: 'lithograph',
    name: '19th Century Lithograph',
    tagline: 'Copperplate Engraving & Natural History Print',
    description: 'Aged laid paper parchment (#FAF6EE), delicate cross-hatching, stippled muscle contours, copperplate borders, and Latin botanical/zoological annotations.',
    bgColor: '#FAF6EE',
    paperAccent: '#EFE5D2',
    inkColor: '#241E19',
    hatchColor: 'rgba(36, 30, 25, 0.82)',
    lineCap: 'round',
    lineJoin: 'round',
    baseStrokeWidth: 3.2,
    hasCarrierShape: false,
    hasFineHatching: true,
    hasTextureNoise: true,
    fontFamily: '"Newsreader", "Baskerville", "Times New Roman", serif',
    drawBackground(ctx, w, h, t) {
      // Warm parchment gradient
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.2, w * 0.5, h * 0.5, w * 0.85);
      grad.addColorStop(0, '#FCF9F2');
      grad.addColorStop(0.7, '#F7F1E3');
      grad.addColorStop(1, '#EFE4D0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Laid paper horizontal lines
      ctx.save();
      ctx.strokeStyle = 'rgba(180, 160, 130, 0.08)';
      ctx.lineWidth = 1;
      const step = Math.max(8, Math.round(h * 0.008));
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Compass watermark in background
      ctx.strokeStyle = 'rgba(160, 140, 110, 0.12)';
      ctx.lineWidth = 1.2;
      const cx = w * 0.5, cy = h * 0.48;
      const cr = Math.min(w, h) * 0.38;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.arc(cx, cy, cr * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    },
    drawCarrier() {},
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      // Double architectural engraving border
      const pad = Math.round(Math.min(w, h) * 0.035);
      ctx.strokeStyle = '#3E342B';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.lineWidth = 1;
      ctx.strokeRect(pad + 6, pad + 6, w - (pad + 6) * 2, h - (pad + 6) * 2);

      // Corner rosettes
      const corners = [
        [pad + 6, pad + 6], [w - pad - 6, pad + 6],
        [pad + 6, h - pad - 6], [w - pad - 6, h - pad - 6]
      ];
      ctx.fillStyle = '#3E342B';
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Plate caption
      ctx.fillStyle = '#241E19';
      ctx.font = `italic 600 ${Math.max(15, Math.round(w * 0.024))}px "Newsreader", "Times New Roman", serif`;
      ctx.textAlign = 'center';
      if (title) {
        ctx.fillText(`Tab. XVII. — ${title}`, w * 0.5, h - pad * 1.8);
      }
      if (subtitle) {
        ctx.font = `italic 400 ${Math.max(12, Math.round(w * 0.016))}px "Newsreader", serif`;
        ctx.fillStyle = '#5A4E42';
        ctx.fillText(subtitle, w * 0.5, h - pad * 0.9);
      }
      ctx.restore();
    }
  },

  storybook: {
    id: 'storybook',
    name: 'Cute Storybook & TikTok',
    tagline: 'Charming Illustrated Manuscript with Lively Expressions',
    description: 'Warm storybook parchment, cute rounded anatomy, expressive eyes with sparkle highlights, cheerful pastel blush, floating sparkles, and TikTok safe-zone layout.',
    bgColor: '#FFFDF9',
    accentPastels: ['#FFD1DC', '#FFE4B5', '#C1E1C1', '#B5EAD7', '#C7CEEA'],
    inkColor: '#2B2118',
    blushColor: 'rgba(255, 120, 120, 0.45)',
    lineCap: 'round',
    lineJoin: 'round',
    baseStrokeWidth: 5.5,
    hasCarrierShape: true,
    hasFineHatching: false,
    hasTextureNoise: false,
    fontFamily: '"Quicksand", "Nunito", "Comic Neue", -apple-system, sans-serif',
    drawBackground(ctx, w, h, t) {
      // Soft cozy warm gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#FEF6E4');
      grad.addColorStop(0.5, '#FFF9EB');
      grad.addColorStop(1, '#F3E8D2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Cute floating sparkle stars
      ctx.save();
      const stars = [
        { x: 0.15, y: 0.12, s: 8 }, { x: 0.85, y: 0.15, s: 10 },
        { x: 0.12, y: 0.78, s: 7 }, { x: 0.88, y: 0.75, s: 9 },
        { x: 0.5, y: 0.08, s: 12 }
      ];
      ctx.fillStyle = '#F9C74F';
      stars.forEach((st, i) => {
        const sx = w * st.x + Math.sin(t * 0.002 + i) * 6;
        const sy = h * st.y + Math.cos(t * 0.002 + i) * 6;
        drawSparkleStar(ctx, sx, sy, st.s);
      });
      ctx.restore();
    },
    drawCarrier(ctx, w, h, t) {
      // Scalloped cloud carrier
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(180, 150, 110, 0.18)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      
      const cx = w * 0.5, cy = h * 0.48;
      const rx = w * 0.42, ry = h * 0.36;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      // TikTok Safe Zone Header Pill
      const pillW = Math.min(w * 0.75, 420);
      const pillH = 44;
      const pillX = (w - pillW) * 0.5;
      const pillY = Math.round(h * 0.06);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = '#2B2118';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22, true, true);

      ctx.fillStyle = '#2B2118';
      ctx.font = `700 ${Math.max(14, Math.round(w * 0.022))}px "Nunito", -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`✨ ${title || 'NUSANTARA TIKTOK'} ✨`, w * 0.5, pillY + pillH * 0.52);

      // Bottom lore badge
      if (subtitle) {
        const cardY = h * 0.86;
        const cardW = Math.min(w * 0.82, 460);
        const cardH = 56;
        const cardX = (w - cardW) * 0.5;

        ctx.fillStyle = '#FFF8EB';
        ctx.strokeStyle = '#2B2118';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 16, true, true);

        ctx.fillStyle = '#2B2118';
        ctx.font = `600 ${Math.max(13, Math.round(w * 0.018))}px "Nunito", sans-serif`;
        ctx.fillText(subtitle, w * 0.5, cardY + cardH * 0.52);
      }
      ctx.restore();
    }
  },

  ukiyo_e: {
    id: 'ukiyo_e',
    name: 'Japanese Ukiyo-e Woodblock',
    tagline: 'Moku-Hanga Color Blends & Expressive Sumi-e Outlines',
    description: 'Textured handmade washi paper, atmospheric Bokashi color gradient fades, bold sweeping sumi-e ink contours, stylized waves, and red seal stamps.',
    paperColor: '#F5EEDC',
    sumiInk: '#161414',
    prussianBlue: '#1F3A52',
    vermilion: '#C93B2B',
    ochreGold: '#DDA15E',
    lineCap: 'round',
    lineJoin: 'round',
    baseStrokeWidth: 4.8,
    hasCarrierShape: false,
    hasFineHatching: false,
    hasTextureNoise: true,
    fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", serif',
    drawBackground(ctx, w, h, t) {
      // Washi paper base
      ctx.fillStyle = '#F5EEDC';
      ctx.fillRect(0, 0, w, h);

      // Bokashi atmospheric gradient at top (deep Prussian indigo fading down)
      const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.35);
      topGrad.addColorStop(0, 'rgba(25, 45, 75, 0.45)');
      topGrad.addColorStop(0.5, 'rgba(45, 85, 125, 0.18)');
      topGrad.addColorStop(1, 'rgba(245, 238, 220, 0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, w, h * 0.35);

      // Bokashi horizon warm ochre band
      const botGrad = ctx.createLinearGradient(0, h * 0.65, 0, h);
      botGrad.addColorStop(0, 'rgba(245, 238, 220, 0)');
      botGrad.addColorStop(0.5, 'rgba(217, 119, 87, 0.22)');
      botGrad.addColorStop(1, 'rgba(201, 59, 43, 0.38)');
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, h * 0.65, w, h * 0.35);

      // Stylized Japanese wave / cloud ribbons
      ctx.save();
      ctx.strokeStyle = 'rgba(31, 58, 82, 0.25)';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 3; i++) {
        const yb = h * 0.82 + i * 28;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 30) {
          const y = yb + Math.sin((x + t * 0.05 + i * 80) * 0.02) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    },
    drawCarrier() {},
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      // Traditional Red Hanko Seal (Square Vermilion Cartouche)
      const sealSize = Math.max(48, Math.round(w * 0.065));
      const sealX = w - sealSize - 28;
      const sealY = 28;

      ctx.fillStyle = '#C93B2B';
      ctx.fillRect(sealX, sealY, sealSize, sealSize);
      ctx.strokeStyle = '#8E180E';
      ctx.lineWidth = 2;
      ctx.strokeRect(sealX + 2, sealY + 2, sealSize - 4, sealSize - 4);

      // Seal character
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${Math.round(sealSize * 0.38)}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('雅印', sealX + sealSize * 0.5, sealY + sealSize * 0.5);

      // Vertical Japanese title card
      if (title) {
        const cardW = 34;
        const cardH = 160;
        const cardX = 32;
        const cardY = 32;

        ctx.fillStyle = '#FAF7F0';
        ctx.fillRect(cardX, cardY, cardW, cardH);
        ctx.strokeStyle = '#161414';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cardX, cardY, cardW, cardH);

        ctx.fillStyle = '#161414';
        ctx.font = `600 13px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('東洋名勝', cardX + cardW * 0.5, cardY + 22);
      }
      ctx.restore();
    }
  },

  blueprint: {
    id: 'blueprint',
    name: 'Cyanotype & Blueprint CAD',
    tagline: 'Technical Precision Schematics & Millimeter Drafting',
    description: 'Deep Prussian blueprint blue (#0A2342), luminous cyan drafting lines (#00E5FF), millimeter engineering grid, dimensional callouts, and orthographic views.',
    bgColor: '#081C36',
    gridCyan: 'rgba(0, 229, 255, 0.14)',
    lineCyan: '#00E5FF',
    dimWhite: '#E2F1F8',
    lineCap: 'square',
    lineJoin: 'miter',
    baseStrokeWidth: 2.4,
    hasCarrierShape: false,
    hasFineHatching: false,
    hasTextureNoise: false,
    fontFamily: '"JetBrains Mono", "Courier New", monospace',
    drawBackground(ctx, w, h) {
      // Blueprint deep cyan navy
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.85);
      grad.addColorStop(0, '#0C2A4F');
      grad.addColorStop(1, '#06162B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Millimeter grid
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.09)';
      ctx.lineWidth = 1;
      const step = 30;
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Major grid line every 120px
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
      ctx.lineWidth = 1.4;
      for (let x = 0; x <= w; x += step * 4) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step * 4) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();
    },
    drawCarrier() {},
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      // Engineering Title Block (Corner Box)
      const boxW = Math.min(w * 0.65, 360);
      const boxH = 80;
      const boxX = w - boxW - 24;
      const boxY = h - boxH - 24;

      ctx.fillStyle = 'rgba(10, 35, 66, 0.88)';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      // Title block division
      ctx.beginPath();
      ctx.moveTo(boxX, boxY + 28);
      ctx.lineTo(boxX + boxW, boxY + 28);
      ctx.stroke();

      ctx.fillStyle = '#00E5FF';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`SCHEMATIC // ${title.toUpperCase() || 'SPECIFICATION'}`, boxX + 12, boxY + 18);

      ctx.fillStyle = '#E2F1F8';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`SCALE: 1:50 | PROJ: ORTHO-01 | DWG REV C`, boxX + 12, boxY + 48);
      ctx.fillText(subtitle || 'CONFIDENTIAL ARCHITECTURAL DRAFT', boxX + 12, boxY + 66);

      // Target crosshairs
      const drawCross = (cx, cy) => {
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.5)';
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy);
        ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + 10);
        ctx.stroke();
      };
      drawCross(24, 24);
      drawCross(w - 24, 24);
      ctx.restore();
    }
  },

  linocut: {
    id: 'linocut',
    name: 'Monochrome Linocut & Woodcut',
    tagline: 'Hand-Carved Relief Block Printing & Risograph Ink',
    description: 'High-contrast black oil-based block printing ink on cream archival paper (#F5EBE0), organic chisel gouges, raw textural relief, and bold negative space carving.',
    bgColor: '#F4ECE1',
    inkColor: '#121212',
    lineCap: 'butt',
    lineJoin: 'miter',
    baseStrokeWidth: 8.0,
    hasCarrierShape: false,
    hasFineHatching: false,
    hasTextureNoise: true,
    fontFamily: '"Impact", "Cinzel", -apple-system, sans-serif',
    drawBackground(ctx, w, h) {
      // Archival cream block-print paper
      ctx.fillStyle = '#F4ECE1';
      ctx.fillRect(0, 0, w, h);

      // Woodgrain background texture hint
      ctx.save();
      ctx.strokeStyle = 'rgba(40, 30, 20, 0.05)';
      ctx.lineWidth = 1.2;
      for (let y = 0; y < h; y += 14) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        for (let x = 0; x < w; x += 40) {
          ctx.lineTo(x, y + Math.sin(x * 0.01 + y * 0.02) * 3);
        }
        ctx.stroke();
      }
      ctx.restore();
    },
    drawCarrier() {},
    drawDecoration(ctx, w, h, t, title = '', subtitle = '') {
      ctx.save();
      // Heavy linocut block border
      const pad = Math.round(Math.min(w, h) * 0.04);
      ctx.strokeStyle = '#121212';
      ctx.lineWidth = 6;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Chiseled corner cuts
      ctx.fillStyle = '#121212';
      const csize = 20;
      ctx.fillRect(pad, pad, csize, csize);
      ctx.fillRect(w - pad - csize, pad, csize, csize);
      ctx.fillRect(pad, h - pad - csize, csize, csize);
      ctx.fillRect(w - pad - csize, h - pad - csize, csize, csize);

      // Bold relief typography
      ctx.fillStyle = '#121212';
      ctx.font = `900 ${Math.max(18, Math.round(w * 0.028))}px "Impact", sans-serif`;
      ctx.textAlign = 'center';
      if (title) {
        ctx.fillText(title.toUpperCase(), w * 0.5, h - pad * 1.8);
      }
      ctx.restore();
    }
  }
};

function drawSparkleStar(ctx, cx, cy, size) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : size * 0.35;
    const a = (i / 8) * Math.PI * 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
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
