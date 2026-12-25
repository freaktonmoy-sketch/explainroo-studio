// Animated Midnight-theme promo video for fitntry in Bangla (16:9, ~33.4s)
// Narration generated with edge-tts (bn-BD-NabanitaNeural) and muxed via scripts/mux-bangla.py

const BN_FONT = "'Noto Sans Bengali', system-ui, sans-serif";

// Soft radial ambient glow behind hero elements
function drawGlow(ctx, x, y, r, color, alpha = 0.18) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Clean vector overshirt / jacket garment icon for product page and try-on preview
function drawGarment(ctx, cx, cy, scale, stroke, fill, accentGlow) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.moveTo(-42, -108);
  ctx.quadraticCurveTo(0, -86, 42, -108);
  ctx.lineTo(106, -80);
  ctx.lineTo(138, 12);
  ctx.lineTo(94, 30);
  ctx.lineTo(74, -22);
  ctx.lineTo(74, 118);
  ctx.quadraticCurveTo(0, 128, -74, 118);
  ctx.lineTo(-74, -22);
  ctx.lineTo(-94, 30);
  ctx.lineTo(-138, 12);
  ctx.lineTo(-106, -80);
  ctx.closePath();

  const grad = ctx.createLinearGradient(-80, -100, 80, 120);
  grad.addColorStop(0, fill);
  grad.addColorStop(1, accentGlow);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Collar + center seam
  ctx.beginPath();
  ctx.moveTo(-42, -108);
  ctx.lineTo(-16, -64);
  ctx.lineTo(0, -86);
  ctx.lineTo(16, -64);
  ctx.lineTo(42, -108);
  ctx.moveTo(0, -86);
  ctx.lineTo(0, 122);
  ctx.lineWidth = 2.8;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Buttons
  ctx.fillStyle = stroke;
  for (const by of [-40, -2, 36, 74]) {
    ctx.beginPath();
    ctx.arc(0, by, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Chest pocket
  ctx.beginPath();
  ctx.roundRect(22, -32, 30, 32, 4);
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.restore();
}

// Stylized minimal shopper silhouette for virtual try-on preview
function drawSilhouette(ctx, cx, cy, scale, stroke, fill) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.arc(0, -158, 34, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(-14, -124, 28, 28, 6);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-70, -86);
  ctx.lineTo(70, -86);
  ctx.lineTo(96, 130);
  ctx.lineTo(52, 136);
  ctx.lineTo(36, 180);
  ctx.lineTo(-36, 180);
  ctx.lineTo(-52, 136);
  ctx.lineTo(-96, 130);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

function drawCardSurface(ctx, x, y, w, h, { radius = 24, fill, border, lineWidth = 2 }) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

// Helper to render split-colored "fitntry" wordmark cleanly
function drawWordmark(ctx, size, whiteColor, accentColor) {
  ctx.save();
  ctx.font = `800 ${Math.round(size)}px system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const w1 = ctx.measureText('fitn').width;
  const w2 = ctx.measureText('try').width;
  const total = w1 + w2;
  ctx.fillStyle = whiteColor;
  ctx.fillText('fitn', -total / 2, 0);
  ctx.fillStyle = accentColor;
  ctx.fillText('try', -total / 2 + w1, 0);
  ctx.restore();
}

export default {
  // Scene 1: Problem hook (0.0s - 7.21s)
  hook(s) {
    const { w, h, top } = s.safe;
    const u = Math.min(w, h) / 100;
    const accent = s.color('accent');
    const purple = s.color('purple');
    const pink = s.color('pink');
    const muted = s.color('muted');

    s.camera([]);

    s.draw({ at: -1 }, (ctx) => {
      drawGlow(ctx, s.cx - w * 0.24, s.cy + h * 0.14, u * 48, purple, 0.2);
      drawGlow(ctx, s.cx + w * 0.24, s.cy + h * 0.14, u * 48, pink, 0.16);
      drawGlow(ctx, s.cx, top + h * 0.18, u * 42, accent, 0.12);
    });

    s.text('অনলাইন শপিং সমস্যা', {
      x: s.cx,
      y: top + h * 0.11,
      size: u * 3.3,
      font: 'body',
      color: accent,
      bold: true,
      at: -1,
    });

    s.title('অনলাইনে আর *অনুমান* নয়', {
      x: s.cx,
      y: top + h * 0.25,
      size: u * 9.0,
      font: 'body',
      at: -1,
    });

    s.text('প্রতিটি অনলাইন পোশাক কেনার আগে থাকে দুটি প্রশ্ন', {
      x: s.cx,
      y: top + h * 0.37,
      size: u * 3.9,
      font: 'body',
      color: muted,
      at: 0.45,
      sfx: false,
    });

    const cardW = w * 0.39;
    const cardH = h * 0.43;
    const gap = w * 0.05;
    const leftCx = s.cx - cardW / 2 - gap / 2;
    const rightCx = s.cx + cardW / 2 + gap / 2;
    const cardCy = top + h * 0.69;

    // Left card: দেখতে কেমন লাগবে? (arrives at 3.50s)
    s.group({ x: leftCx, y: cardCy, at: 3.5, enter: 'rise' }, () => {
      s.box('', {
        x: 0,
        y: 0,
        w: cardW,
        h: cardH,
        color: 'purple',
        radius: 26,
        width: 2.5,
      });
      s.icon('shirt', {
        x: 0,
        y: -cardH * 0.2,
        size: u * 9.5,
        color: 'purple',
        bg: 'circle',
        bgScale: 1.5,
        at: 3.5,
        sfx: false,
      });
      s.text('দেখতে কেমন লাগবে?', {
        x: 0,
        y: cardH * 0.14,
        size: u * 5.2,
        font: 'body',
        bold: true,
        color: 'ink',
        at: 3.5,
        sfx: false,
      });
      s.text('সাধারণ ছবিতে বোঝা যায় না\nপোশাকটি আপনার গায়ে কেমন মানাবে', {
        x: 0,
        y: cardH * 0.32,
        size: u * 3.4,
        font: 'body',
        color: muted,
        lineHeight: 1.4,
        at: 3.5,
        sfx: false,
      });
    });

    // Right card: কোন সাইজ ঠিক হবে? (arrives at 4.95s)
    s.group({ x: rightCx, y: cardCy, at: 4.95, enter: 'rise' }, () => {
      s.box('', {
        x: 0,
        y: 0,
        w: cardW,
        h: cardH,
        color: 'pink',
        radius: 26,
        width: 2.5,
      });
      s.icon('ruler', {
        x: 0,
        y: -cardH * 0.2,
        size: u * 9.5,
        color: 'pink',
        bg: 'circle',
        bgScale: 1.5,
        at: 4.95,
        sfx: false,
      });
      s.text('কোন সাইজ ঠিক হবে?', {
        x: 0,
        y: cardH * 0.14,
        size: u * 5.2,
        font: 'body',
        bold: true,
        color: 'ink',
        at: 4.95,
        sfx: false,
      });
      s.text('প্রতিটি ব্র্যান্ডে S, M, L ও XL-এর\nফিট ও মাপ আলাদা হয়ে থাকে', {
        x: 0,
        y: cardH * 0.32,
        size: u * 3.4,
        font: 'body',
        color: muted,
        lineHeight: 1.4,
        at: 4.95,
        sfx: false,
      });
    });
  },

  // Scene 2: Reveal fitntry browser extension (0.0s - 9.20s)
  reveal(s) {
    const { w, h, left, top } = s.safe;
    const u = Math.min(w, h) / 100;
    const ui = s.ui;
    const accent = s.color('accent');
    const teal = s.color('teal');
    const purple = s.color('purple');
    const ink = s.color('ink');
    const muted = s.color('muted');

    s.camera([]);

    s.draw({ at: 0 }, (ctx) => {
      drawGlow(ctx, left + w * 0.2, s.cy, u * 50, accent, 0.22);
      drawGlow(ctx, left + w * 0.72, s.cy + h * 0.04, u * 58, purple, 0.18);
    });

    // Left column: Brand lockup
    const brandX = left + w * 0.02;
    const brandCenter = brandX + w * 0.16;

    s.draw({ x: brandCenter, y: s.cy - u * 21, at: 0.45, enter: 'pop', box: { x: 0, y: 0, w: 96, h: 96 } }, (ctx) => {
      const g = ctx.createLinearGradient(-44, -44, 44, 44);
      g.addColorStop(0, accent);
      g.addColorStop(1, teal);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(-44, -44, 88, 88, 22);
      ctx.fill();
    });
    s.icon('sparkles', {
      x: brandCenter,
      y: s.cy - u * 21,
      size: u * 6.4,
      color: '#0b1020',
      weight: 2.5,
      at: 0.45,
      sfx: false,
    });

    s.draw({
      x: brandCenter,
      y: s.cy - u * 3.5,
      at: 0.45,
      enter: 'fade',
      box: { x: 0, y: 0, w: 380, h: 120 },
    }, (ctx) => {
      drawWordmark(ctx, u * 11.8, ink, accent);
    });

    s.text('এআই ভার্চুয়াল ট্রাই-অন ও\nস্মার্ট সাইজ অ্যাসিস্ট্যান্ট', {
      x: brandCenter,
      y: s.cy + u * 12,
      size: u * 3.9,
      font: 'body',
      color: muted,
      lineHeight: 1.45,
      at: 2.1,
    });

    s.box('', {
      x: brandCenter,
      y: s.cy + u * 28.5,
      w: u * 44,
      h: u * 9.5,
      color: 'teal',
      radius: 999,
      width: 2.2,
      at: 2.4,
      sfx: false,
    });
    s.icon('puzzle', {
      x: brandCenter - u * 15.2,
      y: s.cy + u * 28.5,
      size: u * 3.9,
      color: teal,
      at: 2.4,
      sfx: false,
    });
    s.text('ব্রাউজার এক্সটেনশন', {
      x: brandCenter + u * 2.5,
      y: s.cy + u * 28.5,
      size: u * 3.2,
      font: 'body',
      bold: true,
      color: ink,
      at: 2.4,
      sfx: false,
    });

    // Right column: Interactive mock e-commerce browser
    const bX = left + w * 0.37;
    const bY = top + h * 0.08;
    const bW = w * 0.61;
    const bH = h * 0.84;

    const btnX = bX + bW * 0.48;
    const btnY = bY + bH * 0.69;
    const btnW = bW * 0.45;
    const btnH = 74;
    const clickStart = 5.8;
    const clickTime = 6.85;

    ui.browser(bX, bY, bW, bH, {
      url: 'store.example/linen-overshirt',
      at: 0.25,
      sfx: 'pop',
    }, (px, py, pw, ph) => {
      s.draw({ at: 0.25 }, (ctx) => {
        drawCardSurface(ctx, px + 2, py + 2, pw - 4, ph - 4, {
          radius: 14,
          fill: 'rgba(13, 18, 36, 0.92)',
          border: 'rgba(148, 163, 184, 0.14)',
          lineWidth: 1.5,
        });
      });

      const imgX = px + 34;
      const imgY = py + 34;
      const imgW = pw * 0.40;
      const imgH = ph - 68;

      s.draw({ at: 0.35, box: { x: imgX + imgW / 2, y: imgY + imgH / 2, w: imgW, h: imgH } }, (ctx) => {
        drawCardSurface(ctx, imgX, imgY, imgW, imgH, {
          radius: 18,
          fill: 'rgba(30, 41, 69, 0.8)',
          border: 'rgba(129, 140, 248, 0.28)',
          lineWidth: 2,
        });
        const isActive = s.t >= clickTime;
        drawGlow(ctx, imgX + imgW / 2, imgY + imgH / 2, 165, isActive ? teal : purple, isActive ? 0.32 : 0.16);
        drawGarment(
          ctx,
          imgX + imgW / 2,
          imgY + imgH / 2,
          1.12,
          isActive ? teal : 'rgba(203, 213, 225, 0.88)',
          isActive ? 'rgba(45, 212, 191, 0.38)' : 'rgba(99, 102, 241, 0.30)',
          isActive ? 'rgba(99, 102, 241, 0.28)' : 'rgba(30, 41, 59, 0.5)'
        );

        if (isActive) {
          const scanT = ((s.t - clickTime) * 0.9) % 1;
          const sy = imgY + 34 + scanT * (imgH - 68);
          const lg = ctx.createLinearGradient(imgX + 16, sy, imgX + imgW - 16, sy);
          lg.addColorStop(0, 'rgba(45,212,191,0)');
          lg.addColorStop(0.5, 'rgba(45,212,191,0.95)');
          lg.addColorStop(1, 'rgba(45,212,191,0)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(imgX + 20, sy);
          ctx.lineTo(imgX + imgW - 20, sy);
          ctx.stroke();
        }
      });

      const dx = imgX + imgW + 38;
      const dy = py + 46;

      ui.pill('অনলাইন স্টোর', dx, dy, 'purple', { size: 24, font: BN_FONT });
      ui.text('টেইলর্ড ওভারশার্ট', dx, dy + 66, {
        size: 38,
        weight: 700,
        font: 'body',
        color: ink,
      });
      ui.text('সফট কটন ব্লেন্ড শার্ট', dx, dy + 118, {
        size: 27,
        font: 'body',
        color: muted,
      });

      ui.text('সাইজ নির্বাচন করুন', dx, dy + 180, {
        size: 24,
        font: 'body',
        weight: 600,
        color: muted,
      });
      const sizeLabels = ['S', 'M', 'L', 'XL'];
      sizeLabels.forEach((sz, idx) => {
        const sx = dx + idx * 74;
        const selected = sz === 'M' && s.t >= clickTime;
        ui.card(sx, dy + 220, 60, 56, {
          fill: selected ? 'rgba(45, 212, 191, 0.22)' : 'rgba(30, 41, 69, 0.85)',
          border: selected ? teal : 'rgba(148, 163, 184, 0.30)',
          radius: 12,
        });
        ui.text(sz, sx + 30, dy + 248, {
          size: 26,
          weight: 700,
          color: selected ? teal : ink,
          align: 'center',
          base: 'middle',
        });
      });

      ui.button('fitntry দিয়ে ট্রাই করুন', btnX, btnY, btnW, btnH, {
        variant: 'primary',
        icon: 'sparkles',
        color: accent,
        press: ui.press(clickTime),
      });

      if (s.t >= clickTime + 0.15) {
        ui.pill('ভার্চুয়াল ট্রাই-অন চালু হয়েছে!', btnX + btnW / 2, btnY + btnH + 40, 'green', {
          align: 'center',
          dot: true,
          pulse: true,
          size: 24,
        });
      }
    });

    const cursorStartX = bX + bW * 0.86;
    const cursorStartY = bY + bH * 0.32;
    ui.cursor([
      { at: clickStart, x: cursorStartX, y: cursorStartY, dur: 0.1 },
      { at: clickStart + 0.15, x: btnX + btnW * 0.54, y: btnY + btnH * 0.52, dur: 0.78, arc: -0.25 },
      { at: clickTime, click: true },
    ], { out: clickTime + 1.5 });

    s.sfx('sparkle', clickTime + 0.12, { gain: 0.5 });
  },

  // Scene 3: Dual core features (0.0s - 8.60s)
  features(s) {
    const { w, h, top } = s.safe;
    const u = Math.min(w, h) / 100;
    const accent = s.color('accent');
    const purple = s.color('purple');
    const teal = s.color('teal');
    const green = s.color('green');
    const ink = s.color('ink');
    const muted = s.color('muted');

    s.camera([]);

    const panelW = w * 0.44;
    const panelH = h * 0.78;
    const gap = w * 0.05;
    const leftCx = s.cx - panelW / 2 - gap / 2;
    const rightCx = s.cx + panelW / 2 + gap / 2;
    const panelCy = top + h * 0.56;

    const previewAt = 1.65;
    const sizingAt = 3.45;
    const idealAt = 5.65;

    s.draw({ at: 0 }, (ctx) => {
      drawGlow(ctx, leftCx, panelCy, u * 54, purple, 0.22);
      if (s.t >= sizingAt) {
        drawGlow(ctx, rightCx, panelCy, u * 54, teal, 0.22);
      }
    });

    s.text('দুটি সমস্যা। *একটি* এক্সটেনশন।', {
      x: s.cx,
      y: top + h * 0.09,
      size: u * 6.4,
      font: 'body',
      bold: true,
      at: 0,
    });

    // Left panel: AI Virtual Try-On
    s.box('', {
      x: leftCx,
      y: panelCy,
      w: panelW,
      h: panelH,
      color: 'purple',
      radius: 28,
      width: 2.5,
      at: 0.2,
    });

    s.box('', {
      x: leftCx,
      y: panelCy - panelH * 0.375,
      w: u * 48,
      h: u * 9.0,
      color: 'purple',
      radius: 999,
      width: 2.0,
      at: 0.25,
      sfx: false,
    });
    s.icon('sparkles', {
      x: leftCx - u * 16.5,
      y: panelCy - panelH * 0.375,
      size: u * 3.8,
      color: purple,
      at: 0.25,
      sfx: false,
    });
    s.text('এআই ভার্চুয়াল ট্রাই-অন', {
      x: leftCx + u * 2.5,
      y: panelCy - panelH * 0.375,
      size: u * 3.2,
      font: 'body',
      bold: true,
      color: ink,
      at: 0.25,
      sfx: false,
    });

    s.draw({
      x: leftCx,
      y: panelCy + u * 2.5,
      at: 0.35,
      box: { x: 0, y: 0, w: 310, h: 360 },
    }, (ctx) => {
      drawSilhouette(ctx, 0, 12, 0.92, 'rgba(148, 163, 184, 0.45)', 'rgba(30, 41, 69, 0.58)');

      const revealP = s.t >= previewAt
        ? Math.min(1, (s.t - previewAt) / 0.45)
        : 0.22;

      ctx.save();
      ctx.globalAlpha = revealP;
      drawGarment(
        ctx,
        0,
        24,
        0.92,
        revealP > 0.7 ? teal : accent,
        'rgba(129, 140, 248, 0.48)',
        'rgba(45, 212, 191, 0.34)'
      );
      ctx.restore();

      if (s.t >= 0.45) {
        const wave = 0.5 + 0.5 * Math.sin(s.t * 2.7);
        const sy = -130 + wave * 290;
        const lg = ctx.createLinearGradient(-150, sy, 150, sy);
        lg.addColorStop(0, 'rgba(45,212,191,0)');
        lg.addColorStop(0.5, 'rgba(45,212,191,0.92)');
        lg.addColorStop(1, 'rgba(45,212,191,0)');
        ctx.strokeStyle = lg;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-150, sy);
        ctx.lineTo(150, sy);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(167, 139, 250, 0.7)';
        ctx.lineWidth = 3;
        const bw = 152, bh = 175, c = 26;
        const corners = [
          [-bw, -bh, 1, 1],
          [bw, -bh, -1, 1],
          [-bw, bh, 1, -1],
          [bw, bh, -1, -1],
        ];
        for (const [cx, cy, dx, dy] of corners) {
          ctx.beginPath();
          ctx.moveTo(cx + dx * c, cy);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx, cy + dy * c);
          ctx.stroke();
        }
      }
    });

    s.text('চেকআউটের আগেই দেখে নিন মানাচ্ছে কি না', {
      x: leftCx,
      y: panelCy + panelH * 0.41,
      size: u * 3.4,
      font: 'body',
      color: muted,
      at: previewAt,
      sfx: false,
    });

    // Right panel: Smart Size Assistant
    s.box('', {
      x: rightCx,
      y: panelCy,
      w: panelW,
      h: panelH,
      color: 'teal',
      radius: 28,
      width: 2.5,
      at: sizingAt,
    });

    s.box('', {
      x: rightCx,
      y: panelCy - panelH * 0.375,
      w: u * 48,
      h: u * 9.0,
      color: 'teal',
      radius: 999,
      width: 2.0,
      at: sizingAt,
      sfx: false,
    });
    s.icon('ruler', {
      x: rightCx - u * 16.5,
      y: panelCy - panelH * 0.375,
      size: u * 3.7,
      color: teal,
      at: sizingAt,
      sfx: false,
    });
    s.text('সঠিক সাইজের পরামর্শ', {
      x: rightCx + u * 2.5,
      y: panelCy - panelH * 0.375,
      size: u * 3.2,
      font: 'body',
      bold: true,
      color: ink,
      at: sizingAt,
      sfx: false,
    });

    s.text('কোন সাইজটি আপনার জন্য সেরা?', {
      x: rightCx,
      y: panelCy - panelH * 0.20,
      size: u * 4.4,
      font: 'body',
      bold: true,
      color: ink,
      at: sizingAt,
      sfx: false,
    });

    const sizes = ['S', 'M', 'L', 'XL'];
    const chipW = panelW * 0.19;
    const chipH = u * 15.5;
    const chipGap = panelW * 0.035;
    const totalChipW = sizes.length * chipW + (sizes.length - 1) * chipGap;
    const startX = rightCx - totalChipW / 2 + chipW / 2;
    const chipY = panelCy - u * 1.5;
    const mX = startX + (chipW + chipGap);

    s.draw({
      at: sizingAt,
      box: { x: rightCx, y: chipY, w: totalChipW, h: chipH + 40 },
    }, (ctx) => {
      const matched = s.t >= idealAt;
      sizes.forEach((label, i) => {
        const cx = startX + i * (chipW + chipGap);
        const isIdeal = label === 'M' && matched;
        const pop = isIdeal ? 1 + 0.08 * Math.min(1, (s.t - idealAt) / 0.25) : 1;

        ctx.save();
        ctx.translate(cx, chipY);
        ctx.scale(pop, pop);

        if (isIdeal) {
          drawGlow(ctx, 0, 0, chipW * 0.95, green, 0.35);
        }

        drawCardSurface(ctx, -chipW / 2, -chipH / 2, chipW, chipH, {
          radius: 18,
          fill: isIdeal ? 'rgba(52, 211, 153, 0.20)' : 'rgba(30, 41, 69, 0.72)',
          border: isIdeal ? green : 'rgba(148, 163, 184, 0.32)',
          lineWidth: isIdeal ? 4 : 2,
        });

        ctx.fillStyle = isIdeal ? green : (matched ? muted : ink);
        ctx.font = `700 ${Math.round(u * 5.8)}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, isIdeal ? -u * 1.0 : 0);

        if (isIdeal) {
          ctx.fillStyle = green;
          ctx.font = `700 ${Math.round(u * 2.5)}px ${BN_FONT}`;
          ctx.fillText('সেরা ফিট', 0, u * 4.4);
        }

        ctx.restore();
      });
    });

    s.box('', {
      x: rightCx,
      y: panelCy + panelH * 0.23,
      w: panelW * 0.76,
      h: u * 10.5,
      color: 'green',
      radius: 18,
      width: 2.5,
      at: idealAt,
      enter: 'pop',
    });
    s.icon('check-circle', {
      x: rightCx - panelW * 0.29,
      y: panelCy + panelH * 0.23,
      size: u * 4.5,
      color: green,
      at: idealAt,
      sfx: false,
    });
    s.text('প্রস্তাবিত: সাইজ M', {
      x: rightCx + u * 2.8,
      y: panelCy + panelH * 0.23,
      size: u * 4.1,
      font: 'body',
      bold: true,
      color: ink,
      at: idealAt,
      sfx: false,
    });

    s.text('সাইজ নিয়ে আর কোনো দুশ্চিন্তা নয়', {
      x: rightCx,
      y: panelCy + panelH * 0.41,
      size: u * 3.4,
      font: 'body',
      color: muted,
      at: idealAt,
      sfx: false,
    });

    s.sfx('ding', idealAt + 0.05, { gain: 0.55 });
    s.burst({ x: mX, y: chipY - chipH * 0.3, at: idealAt + 0.05, count: 16, colors: [green, teal, accent] });
  },

  // Scene 4: Brand outro (0.0s - 8.40s)
  outro(s) {
    const { w, h, top } = s.safe;
    const u = Math.min(w, h) / 100;
    const accent = s.color('accent');
    const purple = s.color('purple');
    const teal = s.color('teal');
    const green = s.color('green');
    const ink = s.color('ink');
    const muted = s.color('muted');

    s.camera([]);

    s.draw({ at: 0 }, (ctx) => {
      drawGlow(ctx, s.cx, s.cy + u * 10, u * 62, accent, 0.24);
      drawGlow(ctx, s.cx - w * 0.22, top + h * 0.24, u * 36, purple, 0.16);
      drawGlow(ctx, s.cx + w * 0.22, top + h * 0.24, u * 36, teal, 0.16);
    });

    const rowY = top + h * 0.24;
    const xs = s.row(3, { width: w * 0.74 });
    const pillW = u * 40;
    const pillH = u * 9.5;
    const pillars = [
      { id: 'p0', label: 'ভার্চুয়াল ট্রাই-অন', icon: 'sparkles', iconOffset: -14.2, color: 'purple', iconHex: purple, at: 0.45 },
      { id: 'p1', label: 'সঠিক সাইজ', icon: 'ruler', iconOffset: -10.4, color: 'green', iconHex: green, at: 2.45 },
      { id: 'p2', label: 'স্মার্ট শপিং', icon: 'shopping-bag', iconOffset: -11.4, color: 'teal', iconHex: teal, at: 4.15 },
    ];

    pillars.forEach((p, i) => {
      s.box('', {
        id: p.id,
        x: xs[i],
        y: rowY,
        w: pillW,
        h: pillH,
        color: p.color,
        radius: 999,
        width: 2.2,
        at: p.at,
      });
      s.icon(p.icon, {
        x: xs[i] + u * p.iconOffset,
        y: rowY,
        size: u * 3.8,
        color: p.iconHex,
        at: p.at,
        sfx: false,
      });
      s.text(p.label, {
        x: xs[i] + u * 2.5,
        y: rowY,
        size: u * 3.3,
        font: 'body',
        bold: true,
        color: ink,
        at: p.at,
        sfx: false,
      });
      if (i > 0) {
        s.arrow(pillars[i - 1].id, p.id, { at: p.at, color: 'muted', width: 3, sfx: false });
      }
    });

    s.draw({
      x: s.cx,
      y: top + h * 0.49,
      at: 4.15,
      enter: 'pop',
      box: { x: 0, y: 0, w: 96, h: 96 },
    }, (ctx) => {
      const g = ctx.createLinearGradient(-46, -46, 46, 46);
      g.addColorStop(0, accent);
      g.addColorStop(1, teal);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(-46, -46, 92, 92, 24);
      ctx.fill();
    });
    s.icon('sparkles', {
      x: s.cx,
      y: top + h * 0.49,
      size: u * 6.8,
      color: '#0b1020',
      weight: 2.5,
      at: 4.15,
      sfx: false,
    });

    s.draw({
      x: s.cx,
      y: top + h * 0.675,
      at: 4.15,
      enter: 'fade',
      box: { x: 0, y: 0, w: 560, h: 165 },
    }, (ctx) => {
      drawWordmark(ctx, u * 16.5, ink, accent);
    });

    s.text('এআই ভার্চুয়াল ক্লোথিং ট্রাই-অন ও সাইজ অ্যাসিস্ট্যান্ট', {
      x: s.cx,
      y: top + h * 0.84,
      size: u * 4.4,
      font: 'body',
      color: muted,
      at: 4.15,
      sfx: false,
    });

    s.sfx('chime', 4.3, { gain: 0.5 });
  },
};
