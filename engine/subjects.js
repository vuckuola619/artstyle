/**
 * ArtStyle Studio — Procedural Subjects Engine
 * High-definition vector generators with crisp silhouettes,
 * unmistakable anatomical clarity, and organic micro-animations.
 */

export const SUBJECTS = {
  komodo: {
    id: 'komodo',
    name: 'Komodo Dragon (Varanus komodoensis)',
    category: 'Fauna',
    defaultPrompt: 'Komodo dragon stalking across volcanic island sand with active forked tongue',
    title: 'Varanus komodoensis',
    subtitle: 'Nusa Tenggara Timur, Indonesia',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.inkColor || '#141413';
      const isAnthropic = style.id === 'anthropic';
      const isLitho = style.id === 'lithograph';
      const isStory = style.id === 'storybook';
      const isBlueprint = style.id === 'blueprint';
      const isLinocut = style.id === 'linocut';

      ctx.strokeStyle = isBlueprint ? style.lineCyan : strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // Ground plane / sand dune
      ctx.beginPath();
      ctx.moveTo(-280, 160);
      ctx.quadraticCurveTo(0, 140, 280, 160);
      ctx.stroke();

      if (isLitho) {
        // Sand cross-hatch shading
        ctx.save();
        ctx.strokeStyle = style.hatchColor;
        ctx.lineWidth = 1;
        for (let x = -260; x <= 260; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, 155);
          ctx.lineTo(x + 10, 175);
          ctx.stroke();
        }
        ctx.restore();
      }

      // --- Body: Muscular curved lizard torso ---
      ctx.beginPath();
      // Back ridge curve
      ctx.moveTo(-180, 50); // Hip
      ctx.bezierCurveTo(-120, -10, -20, -20, 80, 15); // Shoulder
      // Neck and head
      const headBob = Math.sin(t * 0.002) * 5;
      ctx.bezierCurveTo(120, 20 + headBob, 160, 30 + headBob, 210, 45 + headBob); // Snout tip
      // Lower jaw and chin
      ctx.lineTo(200, 62 + headBob);
      ctx.bezierCurveTo(160, 68 + headBob, 110, 65 + headBob, 70, 75); // Throat pouch
      // Chest and belly
      ctx.bezierCurveTo(20, 85, -60, 95, -140, 80); // Belly
      ctx.bezierCurveTo(-160, 75, -180, 65, -180, 50);
      ctx.stroke();

      // --- Dorsal Ridge Scutes / Spikes ---
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.6);
      for (let i = 0; i < 16; i++) {
        const u = i / 15;
        const sx = -160 + u * 220;
        const sy = -15 + Math.sin(u * Math.PI) * -12;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 3, sy - 8);
        ctx.lineTo(sx + 3, sy);
        ctx.stroke();
      }
      ctx.restore();

      // --- Long muscular tapering Tail ---
      const tailSway = Math.sin(t * 0.0025) * 12;
      ctx.beginPath();
      ctx.moveTo(-180, 50);
      ctx.bezierCurveTo(-230, 40, -280, 70 + tailSway, -310, 120 + tailSway);
      ctx.bezierCurveTo(-320, 140 + tailSway, -280, 145 + tailSway, -240, 110 + tailSway);
      ctx.bezierCurveTo(-200, 85, -170, 75, -150, 75);
      ctx.stroke();

      // --- Front Leg & 5 Articulated Claws ---
      ctx.beginPath();
      ctx.moveTo(70, 55);
      ctx.bezierCurveTo(85, 80, 90, 110, 75, 145); // Forearm
      ctx.lineTo(60, 155); // Wrist
      // 5 Claws gripping ground
      const clawsFront = [
        [50, 158], [42, 160], [35, 157], [28, 154], [22, 150]
      ];
      clawsFront.forEach(([cx, cy], idx) => {
        ctx.moveTo(60 - idx * 4, 150);
        ctx.quadraticCurveTo(cx + 4, cy - 2, cx, cy);
      });
      ctx.stroke();

      // --- Back Leg & Claws ---
      ctx.beginPath();
      ctx.moveTo(-140, 55);
      ctx.bezierCurveTo(-125, 85, -115, 115, -135, 150);
      // 4-5 Claws
      const clawsBack = [[-145, 155], [-153, 156], [-160, 154], [-168, 150]];
      clawsBack.forEach(([cx, cy], idx) => {
        ctx.moveTo(-135 - idx * 4, 148);
        ctx.quadraticCurveTo(cx + 3, cy - 2, cx, cy);
      });
      ctx.stroke();

      // --- Head Details: Eyes, Nostril, Ear, Mouth ---
      const hy = headBob;
      // Eye
      ctx.beginPath();
      if (isStory) {
        // Cute large expressive shiny eye
        ctx.fillStyle = strokeCol;
        ctx.arc(165, 38 + hy, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(163, 35 + hy, 3.5, 0, Math.PI * 2);
        ctx.arc(168, 41 + hy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Sharp reptilian eye
        ctx.arc(165, 40 + hy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(158, 38 + hy);
        ctx.lineTo(172, 40 + hy);
        ctx.stroke();
      }

      // Nostril near snout
      ctx.beginPath();
      ctx.arc(202, 45 + hy, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Mouth slit
      ctx.beginPath();
      ctx.moveTo(206, 50 + hy);
      ctx.bezierCurveTo(180, 52 + hy, 150, 55 + hy, 135, 58 + hy);
      ctx.stroke();

      // --- Dynamic Active Forked Tongue (Blep!) ---
      const tongueCycle = Math.sin(t * 0.005);
      if (tongueCycle > 0.1) {
        const tLen = (tongueCycle - 0.1) * 45;
        const tx = 208 + tLen;
        const ty = 50 + hy + Math.sin(t * 0.01) * 4;

        ctx.save();
        ctx.strokeStyle = isAnthropic ? '#D97757' : (isStory ? '#FF6B6B' : strokeCol);
        ctx.lineWidth = Math.max(2.5, ctx.lineWidth * 0.5);
        ctx.beginPath();
        ctx.moveTo(206, 50 + hy);
        ctx.lineTo(tx, ty);
        // Fork tips
        ctx.lineTo(tx + 14, ty - 6);
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + 14, ty + 6);
        ctx.stroke();
        ctx.restore();
      }

      // Storybook blush
      if (isStory) {
        ctx.save();
        ctx.fillStyle = style.blushColor || 'rgba(255, 120, 120, 0.45)';
        ctx.beginPath();
        ctx.ellipse(155, 48 + hy, 12, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Lithograph anatomical muscle cross-hatching
      if (isLitho) {
        ctx.save();
        ctx.strokeStyle = style.hatchColor;
        ctx.lineWidth = 1;
        // Shoulder hatching
        for (let y = 30; y <= 70; y += 5) {
          ctx.beginPath();
          ctx.moveTo(60, y);
          ctx.lineTo(85, y + 10);
          ctx.stroke();
        }
        // Flank rib lines
        for (let x = -80; x <= 40; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, 15);
          ctx.lineTo(x - 8, 70);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.restore();
    }
  },

  orangutan: {
    id: 'orangutan',
    name: 'Bornean Orangutan (Pongo pygmaeus)',
    category: 'Fauna',
    defaultPrompt: 'Wise majestic orangutan sitting thoughtfully on a rainforest ironwood branch',
    title: 'Pongo pygmaeus',
    subtitle: 'Tanjung Puting, Kalimantan',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.47;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');
      const isAnthropic = style.id === 'anthropic';
      const isLitho = style.id === 'lithograph';
      const isStory = style.id === 'storybook';

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // --- Ironwood Tree Branch ---
      ctx.beginPath();
      ctx.moveTo(-280, 130);
      ctx.bezierCurveTo(-100, 120, 100, 145, 280, 135);
      ctx.lineTo(280, 175);
      ctx.bezierCurveTo(80, 185, -80, 160, -280, 170);
      ctx.closePath();
      ctx.stroke();

      // Hanging liana vines & leaves
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.4);
      ctx.beginPath();
      ctx.moveTo(-180, 150);
      ctx.bezierCurveTo(-190, 200, -170, 230, -185, 270);
      ctx.moveTo(190, 150);
      ctx.bezierCurveTo(200, 190, 180, 240, 195, 280);
      ctx.stroke();
      ctx.restore();

      // Primate subtle breathing
      const breath = Math.sin(t * 0.002) * 4;

      // --- Massive Broad Shoulders & Shaggy Fur Silhouette ---
      ctx.beginPath();
      // Left shoulder fur
      ctx.moveTo(-130, 40 + breath);
      ctx.bezierCurveTo(-160, -20, -110, -90, -40, -110);
      // Head dome
      ctx.bezierCurveTo(-20, -125, 20, -125, 40, -110);
      // Right shoulder fur
      ctx.bezierCurveTo(110, -90, 160, -20, 130, 40 + breath);
      // Lower back / rump
      ctx.bezierCurveTo(140, 110, 90, 135, 50, 135);
      ctx.lineTo(-50, 135);
      ctx.bezierCurveTo(-90, 135, -140, 110, -130, 40 + breath);
      ctx.stroke();

      // --- Characteristic Male Facial Flange Discs (Cheek Pads) ---
      // Left cheek pad
      ctx.beginPath();
      ctx.ellipse(-52, -35, 24, 42, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      // Right cheek pad
      ctx.beginPath();
      ctx.ellipse(52, -35, 24, 42, 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // --- Facial Disc & Brow Ridge ---
      ctx.beginPath();
      ctx.moveTo(-35, -55);
      ctx.quadraticCurveTo(0, -62, 35, -55);
      ctx.stroke();

      // --- Eyes ---
      if (isStory) {
        // Big warm soul eyes
        ctx.beginPath();
        ctx.fillStyle = strokeCol;
        ctx.arc(-22, -42, 8, 0, Math.PI * 2);
        ctx.arc(22, -42, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-24, -44, 3, 0, Math.PI * 2);
        ctx.arc(20, -44, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = strokeCol;
      } else {
        // Deep soulful thoughtful eyes
        ctx.beginPath();
        ctx.arc(-20, -42, 4.5, 0, Math.PI * 2);
        ctx.arc(20, -42, 4.5, 0, Math.PI * 2);
        ctx.fill();
        // Eye folds
        ctx.beginPath();
        ctx.moveTo(-28, -48); ctx.lineTo(-12, -48);
        ctx.moveTo(12, -48); ctx.lineTo(28, -48);
        ctx.stroke();
      }

      // --- Nose & Nostrils ---
      ctx.beginPath();
      ctx.moveTo(-12, -26);
      ctx.quadraticCurveTo(0, -32, 12, -26);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-7, -22, 2.5, 0, Math.PI * 2);
      ctx.arc(7, -22, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // --- Mouth & Beard ---
      ctx.beginPath();
      ctx.moveTo(-20, -8);
      ctx.quadraticCurveTo(0, -2, 20, -8); // Gentle wise smile
      ctx.stroke();

      // Chin beard tuft
      ctx.beginPath();
      ctx.moveTo(-15, 6);
      ctx.quadraticCurveTo(0, 22, 15, 6);
      ctx.stroke();

      // --- Left Arm & Hand Gripping Branch ---
      ctx.beginPath();
      ctx.moveTo(-120, 30);
      ctx.bezierCurveTo(-145, 70, -135, 110, -100, 132);
      ctx.stroke();
      // Fingers curling around branch
      for (let f = 0; f < 4; f++) {
        ctx.beginPath();
        ctx.moveTo(-105 + f * 9, 130);
        ctx.quadraticCurveTo(-102 + f * 9, 146, -108 + f * 9, 152);
        ctx.stroke();
      }

      // --- Right Arm & Hand Resting ---
      ctx.beginPath();
      ctx.moveTo(120, 30);
      ctx.bezierCurveTo(145, 70, 135, 110, 100, 132);
      ctx.stroke();
      for (let f = 0; f < 4; f++) {
        ctx.beginPath();
        ctx.moveTo(105 - f * 9, 130);
        ctx.quadraticCurveTo(102 - f * 9, 146, 108 - f * 9, 152);
        ctx.stroke();
      }

      // --- Cascading Shaggy Fur Texture ---
      ctx.save();
      ctx.lineWidth = Math.max(1.8, ctx.lineWidth * 0.45);
      const furStrokes = [
        [-100, -10, -125, 25], [-85, 20, -110, 60], [-70, 50, -90, 95],
        [100, -10, 125, 25], [85, 20, 110, 60], [70, 50, 90, 95],
        [-30, 25, -45, 65], [0, 35, 0, 75], [30, 25, 45, 65]
      ];
      furStrokes.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo((x1 + x2) * 0.5 + 4, (y1 + y2) * 0.5, x2, y2);
        ctx.stroke();
      });
      ctx.restore();

      // Cute Baby Orangutan Peeking (if storybook or cute mode)
      if (isStory) {
        ctx.save();
        // Baby head clinging to shoulder
        ctx.beginPath();
        ctx.ellipse(65, 20, 22, 22, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Baby eyes
        ctx.fillStyle = strokeCol;
        ctx.beginPath();
        ctx.arc(58, 18, 5, 0, Math.PI * 2);
        ctx.arc(72, 18, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(57, 16, 2, 0, Math.PI * 2);
        ctx.arc(71, 16, 2, 0, Math.PI * 2);
        ctx.fill();
        // Baby tuft
        ctx.beginPath();
        ctx.moveTo(65, -2); ctx.lineTo(65, -12);
        ctx.moveTo(60, -1); ctx.lineTo(55, -10);
        ctx.moveTo(70, -1); ctx.lineTo(75, -10);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }
  },

  bromo: {
    id: 'bromo',
    name: 'Mount Bromo & Tengger Caldera',
    category: 'Landscape',
    defaultPrompt: 'Epic sunrise over Tengger caldera with active steaming Bromo crater and Batok ridges',
    title: 'Caldera Tengger & Bromo',
    subtitle: 'Jawa Timur, Indonesia',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');
      const isLitho = style.id === 'lithograph';
      const isStory = style.id === 'storybook';

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // --- Background: Majestic Peak of Mt. Semeru ---
      ctx.beginPath();
      ctx.moveTo(-160, -60);
      ctx.lineTo(0, -180);
      ctx.lineTo(160, -60);
      ctx.stroke();

      // Semeru ash plume
      const ashPuff = Math.sin(t * 0.0015) * 8;
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.5);
      ctx.beginPath();
      ctx.arc(10, -200 + ashPuff, 14, 0, Math.PI * 2);
      ctx.arc(28, -215 + ashPuff, 18, 0, Math.PI * 2);
      ctx.arc(42, -235 + ashPuff, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // --- Caldera Ridge Horizon ---
      ctx.beginPath();
      ctx.moveTo(-280, 20);
      ctx.bezierCurveTo(-200, -10, -100, 10, 0, -20);
      ctx.bezierCurveTo(100, -10, 200, 15, 280, 5);
      ctx.stroke();

      // --- Gunung Batok (Cone with 32 Fluted Radial Ridges) ---
      // Left side cone
      ctx.beginPath();
      ctx.moveTo(-220, 120);
      ctx.lineTo(-120, -50); // Peak of Batok
      ctx.lineTo(-20, 120);
      ctx.stroke();

      // 14 Fluted vertical erosion ridges of Batok
      ctx.save();
      ctx.lineWidth = Math.max(1.8, ctx.lineWidth * 0.45);
      for (let i = 1; i <= 14; i++) {
        const u = i / 15;
        const bx = -220 + u * 200;
        ctx.beginPath();
        ctx.moveTo(-120, -48);
        ctx.quadraticCurveTo(-120 + (u - 0.5) * 60, 30, bx, 118);
        ctx.stroke();
      }
      ctx.restore();

      // --- Mt. Bromo Active Smoldering Crater ---
      // Rugged crater rim
      ctx.beginPath();
      ctx.moveTo(-30, 110);
      ctx.bezierCurveTo(30, 80, 110, 75, 170, 95);
      ctx.bezierCurveTo(200, 110, 220, 130, 240, 150);
      ctx.stroke();

      // Inner crater vent ellipse
      ctx.beginPath();
      ctx.ellipse(100, 90, 55, 16, 0.1, 0, Math.PI * 2);
      ctx.stroke();

      // Billowing Procedural Sulfur Smoke Plumes from Bromo
      ctx.save();
      ctx.lineWidth = Math.max(2.2, ctx.lineWidth * 0.6);
      const smokeOffsets = [
        [90, 70, 22, 0], [115, 45, 28, 0.4], [95, 15, 36, 0.8],
        [125, -20, 44, 1.2], [105, -65, 52, 1.6]
      ];
      smokeOffsets.forEach(([sx, sy, r, phase]) => {
        const sway = Math.sin(t * 0.002 + phase) * 10;
        ctx.beginPath();
        ctx.arc(sx + sway, sy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // --- Foreland: Sand Sea Dunes & Tengger Horse Rider ---
      ctx.beginPath();
      ctx.moveTo(-280, 145);
      ctx.bezierCurveTo(-150, 135, 50, 165, 280, 140);
      ctx.moveTo(-280, 175);
      ctx.bezierCurveTo(-80, 165, 120, 190, 280, 170);
      ctx.stroke();

      // Cute/Majestic Tengger Horse silhouette on sand
      ctx.save();
      const hx = -60;
      const hy = 135;
      // Horse body
      ctx.beginPath();
      ctx.ellipse(hx, hy, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      // Horse neck & head
      ctx.beginPath();
      ctx.moveTo(hx + 12, hy - 4);
      ctx.lineTo(hx + 24, hy - 20);
      ctx.lineTo(hx + 28, hy - 16);
      ctx.lineTo(hx + 18, hy + 2);
      ctx.fill();
      // Horse 4 legs
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(hx - 12, hy + 6); ctx.lineTo(hx - 14, hy + 22);
      ctx.moveTo(hx - 6, hy + 6); ctx.lineTo(hx - 7, hy + 22);
      ctx.moveTo(hx + 8, hy + 6); ctx.lineTo(hx + 10, hy + 22);
      ctx.moveTo(hx + 14, hy + 6); ctx.lineTo(hx + 15, hy + 22);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  },

  borobudur: {
    id: 'borobudur',
    name: 'Borobudur Mandala Temple',
    category: 'Architecture',
    defaultPrompt: 'Monumental 8th-century stone stupas of Borobudur with serene Buddha in meditation',
    title: 'Candi Borobudur (8th Century)',
    subtitle: 'Magelang, Jawa Tengah',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');
      const isStory = style.id === 'storybook';

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // Distant Menoreh Hills
      ctx.save();
      ctx.lineWidth = Math.max(1.8, ctx.lineWidth * 0.4);
      ctx.beginPath();
      ctx.moveTo(-280, 40);
      ctx.bezierCurveTo(-180, 0, -80, 25, 0, 10);
      ctx.bezierCurveTo(80, -5, 180, 20, 280, 35);
      ctx.stroke();
      ctx.restore();

      // --- Stepped Stone Terraces (Kamadhatu & Rupadhatu) ---
      const terraceSteps = [
        [-270, 160, 540, 32],
        [-240, 128, 480, 32],
        [-210, 96, 420, 32],
        [-175, 64, 350, 32]
      ];
      terraceSteps.forEach(([tx, ty, tw, th]) => {
        ctx.beginPath();
        ctx.strokeRect(tx, ty, tw, th);
        // Relief panel dividing notches
        ctx.save();
        ctx.lineWidth = Math.max(1.5, ctx.lineWidth * 0.35);
        for (let x = tx + 30; x < tx + tw; x += 35) {
          ctx.beginPath();
          ctx.moveTo(x, ty);
          ctx.lineTo(x, ty + th);
          ctx.stroke();
        }
        ctx.restore();
      });

      // --- Circular Upper Terrace (Arupadhatu) & Stupas ---
      // Left Stupa
      drawSingleStupa(ctx, -120, 35, 42, 58);
      // Right Stupa
      drawSingleStupa(ctx, 120, 35, 42, 58);

      // --- Central Open Stupa with Seated Dhyani Buddha ---
      drawSingleStupa(ctx, 0, 10, 68, 90, true);

      // Seated Buddha Inside Central Cutaway Stupa
      ctx.save();
      // Buddha Head & Ushnisha
      ctx.beginPath();
      ctx.arc(0, -22, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -32, 4, 0, Math.PI * 2); // Ushnisha
      ctx.fill();
      // Torso & Meditation Shoulders
      ctx.beginPath();
      ctx.moveTo(-22, 8);
      ctx.lineTo(0, -12);
      ctx.lineTo(22, 8);
      // Cross-legged lotus base (Padmasana)
      ctx.lineTo(28, 20);
      ctx.lineTo(-28, 20);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // --- Grand Central Pinnacle Stupa Rising Behind ---
      ctx.beginPath();
      ctx.moveTo(-45, 10);
      ctx.bezierCurveTo(-60, -70, -30, -140, 0, -170); // Spire top
      ctx.bezierCurveTo(30, -140, 60, -70, 45, 10);
      ctx.stroke();

      // Spire Rings (Chattra)
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.5);
      for (let y = -140; y >= -165; y -= 7) {
        ctx.beginPath();
        ctx.moveTo(-10, y);
        ctx.lineTo(10, y);
        ctx.stroke();
      }
      ctx.restore();

      ctx.restore();
    }
  },

  phinisi: {
    id: 'phinisi',
    name: 'Phinisi Schooner of Raja Ampat',
    category: 'Maritime',
    defaultPrompt: 'Majestic two-masted Bugis Phinisi schooner with 7 billowing sails cutting through Raja Ampat karst seas',
    title: 'Perahu Layar Phinisi',
    subtitle: 'Kepulauan Raja Ampat, Papua Barat',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');
      const isStory = style.id === 'storybook';

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // --- Background: Raja Ampat Mushroom Karst Islands ---
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.45);
      // Karst 1
      ctx.beginPath();
      ctx.moveTo(-260, 70);
      ctx.bezierCurveTo(-250, 10, -210, -10, -180, 20);
      ctx.bezierCurveTo(-160, 40, -170, 70, -175, 75); // Undercut notch
      ctx.stroke();
      // Karst 2
      ctx.beginPath();
      ctx.moveTo(170, 75);
      ctx.bezierCurveTo(180, 25, 220, 5, 250, 30);
      ctx.bezierCurveTo(270, 50, 260, 75, 265, 80);
      ctx.stroke();
      ctx.restore();

      // Gentle boat rocking
      const rock = Math.sin(t * 0.002) * 0.04;
      ctx.rotate(rock);

      // --- Sleek Wooden Hull of Phinisi ---
      ctx.beginPath();
      ctx.moveTo(-160, 55); // Stern
      ctx.bezierCurveTo(-120, 105, 80, 115, 170, 60); // Bow
      ctx.lineTo(220, 35); // Bowsprit (Anjungan)
      ctx.lineTo(150, 65);
      ctx.lineTo(-145, 60);
      ctx.closePath();
      ctx.stroke();

      // Wooden planks lines
      ctx.save();
      ctx.lineWidth = Math.max(1.8, ctx.lineWidth * 0.35);
      ctx.beginPath();
      ctx.moveTo(-150, 72); ctx.bezierCurveTo(-60, 95, 60, 100, 155, 70);
      ctx.moveTo(-135, 86); ctx.bezierCurveTo(-50, 102, 50, 106, 138, 82);
      ctx.stroke();
      ctx.restore();

      // Side Rudder (Guling) at stern
      ctx.beginPath();
      ctx.moveTo(-150, 68);
      ctx.lineTo(-175, 110);
      ctx.stroke();

      // --- Twin Masts ---
      // Main Mast (Aft)
      ctx.beginPath();
      ctx.moveTo(-40, 60); ctx.lineTo(-40, -160);
      ctx.stroke();
      // Fore Mast
      ctx.beginPath();
      ctx.moveTo(60, 62); ctx.lineTo(60, -145);
      ctx.stroke();

      // --- Billowing 7 Sails of Phinisi ---
      // 1. Main Gaff Sail (Trapezoid, billowing left)
      ctx.beginPath();
      ctx.moveTo(-40, -50);
      ctx.bezierCurveTo(-85, -45, -115, -40, -125, -20);
      ctx.bezierCurveTo(-120, 15, -95, 45, -40, 52);
      ctx.stroke();

      // 2. Main Topsail
      ctx.beginPath();
      ctx.moveTo(-40, -150);
      ctx.bezierCurveTo(-75, -135, -95, -100, -40, -60);
      ctx.stroke();

      // 3. Fore Gaff Sail
      ctx.beginPath();
      ctx.moveTo(60, -40);
      ctx.bezierCurveTo(15, -35, -15, -30, -25, -10);
      ctx.bezierCurveTo(-20, 20, 10, 48, 60, 54);
      ctx.stroke();

      // 4. Fore Topsail
      ctx.beginPath();
      ctx.moveTo(60, -135);
      ctx.bezierCurveTo(25, -120, 5, -90, 60, -50);
      ctx.stroke();

      // 5, 6, 7. Three Jib Sails on Bowsprit (Cucur)
      const jibs = [
        [60, -100, 130, 45],
        [60, -60, 175, 40],
        [60, -20, 215, 36]
      ];
      jibs.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(x1 + 30, y1 + 10, x2 - 20, y2 - 15, x2, y2);
        ctx.lineTo(60, y2 + 10);
        ctx.closePath();
        ctx.stroke();
      });

      // --- Sea Waves & Jumping Dolphin ---
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.5);
      for (let i = 0; i < 4; i++) {
        const wy = 115 + i * 18;
        ctx.beginPath();
        for (let x = -280; x <= 280; x += 30) {
          const y = wy + Math.sin((x + t * 0.05 + i * 50) * 0.03) * 6;
          if (x === -280) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Dolphin arching over water
      const dolX = -190;
      const dolY = 110 + Math.sin(t * 0.003) * 8;
      ctx.beginPath();
      ctx.moveTo(dolX - 25, dolY + 8);
      ctx.bezierCurveTo(dolX - 10, dolY - 14, dolX + 15, dolY - 14, dolX + 30, dolY + 6);
      ctx.bezierCurveTo(dolX + 18, dolY + 2, dolX - 8, dolY + 2, dolX - 25, dolY + 8);
      ctx.fill();
      // Dolphin snout & fin
      ctx.beginPath();
      ctx.moveTo(dolX + 30, dolY + 6); ctx.lineTo(dolX + 38, dolY + 8);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  },

  garuda: {
    id: 'garuda',
    name: 'Garuda Pancasila Emblem',
    category: 'Heritage',
    defaultPrompt: 'Sacred Garuda Pancasila with 17/8/19/45 feathers, 5-sila shield and Bhinneka Tunggal Ika banner',
    title: 'Garuda Pancasila',
    subtitle: 'Lambang Negara Republik Indonesia',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.48;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // Eagle Crest and Head turned Right
      ctx.beginPath();
      ctx.moveTo(0, -90);
      ctx.bezierCurveTo(15, -120, 25, -130, 42, -125); // Crest
      ctx.bezierCurveTo(55, -115, 60, -100, 68, -95); // Crown
      // Hooked Sharp Beak
      ctx.lineTo(84, -90);
      ctx.lineTo(72, -78);
      ctx.lineTo(50, -78);
      ctx.stroke();

      // Piercing Eagle Eye
      ctx.beginPath();
      ctx.arc(52, -92, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // 45 Neck Feathers
      ctx.save();
      ctx.lineWidth = Math.max(1.8, ctx.lineWidth * 0.4);
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(15 + i * 4, -75 + i * 5);
        ctx.lineTo(25 + i * 5, -60 + i * 5);
        ctx.stroke();
      }
      ctx.restore();

      // Outstretched Wings (17 Feathers Left & Right)
      // Left Wing
      ctx.beginPath();
      ctx.moveTo(-40, -40);
      ctx.bezierCurveTo(-110, -110, -190, -130, -260, -80);
      ctx.stroke();
      // Right Wing
      ctx.beginPath();
      ctx.moveTo(40, -40);
      ctx.bezierCurveTo(110, -110, 190, -130, 260, -80);
      ctx.stroke();

      // 17 Feathers on each wing
      ctx.save();
      ctx.lineWidth = Math.max(2, ctx.lineWidth * 0.5);
      for (let f = 0; f < 17; f++) {
        const u = f / 16;
        // Left feathers
        const lx = -250 + u * 190;
        const ly = -80 + Math.sin(u * Math.PI * 0.8) * 90;
        ctx.beginPath();
        ctx.moveTo(-40 - u * 30, -30 + u * 40);
        ctx.quadraticCurveTo(lx + 20, ly - 20, lx, ly);
        ctx.stroke();

        // Right feathers
        const rx = 250 - u * 190;
        const ry = -80 + Math.sin(u * Math.PI * 0.8) * 90;
        ctx.beginPath();
        ctx.moveTo(40 + u * 30, -30 + u * 40);
        ctx.quadraticCurveTo(rx - 20, ry - 20, rx, ry);
        ctx.stroke();
      }
      ctx.restore();

      // 8 Tail Feathers Fan at Bottom
      ctx.save();
      ctx.lineWidth = Math.max(2.5, ctx.lineWidth * 0.6);
      for (let tIdx = -4; tIdx <= 4; tIdx++) {
        if (tIdx === 0) continue;
        const tx = tIdx * 24;
        ctx.beginPath();
        ctx.moveTo(tIdx * 8, 80);
        ctx.lineTo(tx, 160);
        ctx.stroke();
      }
      ctx.restore();

      // Heraldic Chest Shield (5 Sila)
      const sw = 90, sh = 110;
      ctx.beginPath();
      ctx.moveTo(-sw * 0.5, -20);
      ctx.lineTo(sw * 0.5, -20);
      ctx.lineTo(sw * 0.5, 45);
      ctx.quadraticCurveTo(sw * 0.5, 80, 0, 95);
      ctx.quadraticCurveTo(-sw * 0.5, 80, -sw * 0.5, 45);
      ctx.closePath();
      ctx.stroke();

      // Center Star (Sila 1)
      ctx.save();
      drawStar(ctx, 0, 30, 5, 14, 6);
      ctx.fill();
      ctx.restore();

      // Strong Talons Clasping Banner Ribbon
      ctx.beginPath();
      ctx.moveTo(-35, 95); ctx.lineTo(-45, 115);
      ctx.moveTo(-25, 95); ctx.lineTo(-30, 115);
      ctx.moveTo(35, 95); ctx.lineTo(45, 115);
      ctx.moveTo(25, 95); ctx.lineTo(30, 115);
      ctx.stroke();

      // White Ribbon Banner
      ctx.beginPath();
      ctx.moveTo(-160, 120);
      ctx.quadraticCurveTo(0, 105, 160, 120);
      ctx.lineTo(150, 142);
      ctx.quadraticCurveTo(0, 128, -150, 142);
      ctx.closePath();
      ctx.stroke();

      // Motto Inscription
      ctx.save();
      ctx.font = 'bold 11px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BHINNEKA TUNGGAL IKA', 0, 126);
      ctx.restore();

      ctx.restore();
    }
  },

  tarsier: {
    id: 'tarsier',
    name: 'Spectral Tarsier of Sulawesi',
    category: 'Fauna',
    defaultPrompt: 'Adorable tiny tarsier with massive saucer eyes clinging onto vertical bamboo stem',
    title: 'Tarsius spectrumgurskyae',
    subtitle: 'Tangkoko, Sulawesi Utara',
    draw(ctx, w, h, t, style) {
      const cx = w * 0.5;
      const cy = h * 0.48;
      const scale = Math.min(w, h) * 0.0016;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const strokeCol = style.id === 'blueprint' ? style.lineCyan : (style.inkColor || '#141413');

      ctx.strokeStyle = strokeCol;
      ctx.fillStyle = strokeCol;
      ctx.lineCap = style.lineCap || 'round';
      ctx.lineJoin = style.lineJoin || 'round';
      ctx.lineWidth = style.baseStrokeWidth || 6;

      // Vertical Bamboo Stalk
      ctx.beginPath();
      ctx.moveTo(-15, -240); ctx.lineTo(-15, 240);
      ctx.moveTo(25, -240); ctx.lineTo(25, 240);
      ctx.stroke();
      // Bamboo nodes
      [-120, 0, 120].forEach(ny => {
        ctx.beginPath();
        ctx.moveTo(-20, ny); ctx.lineTo(30, ny);
        ctx.stroke();
      });

      // Tarsier Head tilt
      const headTilt = Math.sin(t * 0.002) * 0.08;
      ctx.save();
      ctx.translate(35, -40);
      ctx.rotate(headTilt);

      // Cute round head
      ctx.beginPath();
      ctx.ellipse(0, 0, 48, 42, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Huge Saucer Eyes (Iconic Tarsier Feature)
      const eyeR = 18;
      // Left Eye
      ctx.beginPath();
      ctx.arc(-22, -2, eyeR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-22, -2, eyeR - 3, 0, Math.PI * 2);
      ctx.fill();
      // Eye reflection highlight
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-26, -6, 5, 0, Math.PI * 2);
      ctx.arc(-18, 4, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Right Eye
      ctx.fillStyle = strokeCol;
      ctx.beginPath();
      ctx.arc(22, -2, eyeR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(22, -2, eyeR - 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(18, -6, 5, 0, Math.PI * 2);
      ctx.arc(26, 4, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Delicate Bat-like Ears (Twitching)
      const earTwitch = Math.sin(t * 0.006) * 3;
      ctx.fillStyle = strokeCol;
      // Left Ear
      ctx.beginPath();
      ctx.moveTo(-45, -15);
      ctx.quadraticCurveTo(-75 + earTwitch, -35, -60, 5);
      ctx.stroke();
      // Right Ear
      ctx.beginPath();
      ctx.moveTo(45, -15);
      ctx.quadraticCurveTo(75 - earTwitch, -35, 60, 5);
      ctx.stroke();

      // Tiny button nose and sweet mouth
      ctx.beginPath();
      ctx.arc(0, 16, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, 24); ctx.quadraticCurveTo(0, 27, 6, 24);
      ctx.stroke();

      ctx.restore();

      // Compact Furry Body Clinging to Bamboo
      ctx.beginPath();
      ctx.ellipse(35, 35, 32, 45, 0.1, 0, Math.PI * 2);
      ctx.stroke();

      // Slender Fingers with Suction Pads Clasping Bamboo
      // Forelimb hands gripping stalk
      const gripPads = [[-18, -10], [-18, 0], [-18, 10], [-18, 70], [-18, 80], [-18, 90]];
      gripPads.forEach(([gx, gy]) => {
        ctx.beginPath();
        ctx.arc(gx, gy, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Long Thin Tail Hanging Down
      const tailSwing = Math.sin(t * 0.003) * 12;
      ctx.beginPath();
      ctx.moveTo(35, 80);
      ctx.bezierCurveTo(45, 130, 20 + tailSwing, 170, 30 + tailSwing, 220);
      ctx.stroke();
      // Tuft at tail tip
      ctx.beginPath();
      ctx.ellipse(30 + tailSwing, 222, 6, 12, 0.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }
};

function drawSingleStupa(ctx, x, y, radius, height, isOpen = false) {
  ctx.save();
  ctx.translate(x, y);

  // Stupa Bell Shape
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.bezierCurveTo(-radius * 1.05, -height * 0.5, -radius * 0.4, -height * 0.85, 0, -height);
  ctx.bezierCurveTo(radius * 0.4, -height * 0.85, radius * 1.05, -height * 0.5, radius, 0);
  ctx.closePath();
  ctx.stroke();

  // Spire Pinnacle
  ctx.beginPath();
  ctx.moveTo(0, -height);
  ctx.lineTo(0, -height - 24);
  ctx.stroke();

  if (isOpen) {
    // Cutaway arch to view Buddha
    ctx.beginPath();
    ctx.ellipse(0, -height * 0.4, radius * 0.65, height * 0.4, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Diamond lattice openings
    ctx.save();
    ctx.lineWidth = Math.max(1.5, ctx.lineWidth * 0.4);
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        if (Math.abs(r) + Math.abs(c) <= 3) {
          const dx = c * 11;
          const dy = -height * 0.45 + r * 11;
          ctx.strokeRect(dx - 3, dy - 3, 6, 6);
        }
      }
    }
    ctx.restore();
  }

  ctx.restore();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}
