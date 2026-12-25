// Animated Midnight-theme promo video for fitntry (16:9, ~30s)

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

  // Outer silhouette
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

  // Head
  ctx.beginPath();
  ctx.arc(0, -158, 34, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Neck
  ctx.beginPath();
  ctx.roundRect(-14, -124, 28, 28, 6);
  ctx.fill();
  ctx.stroke();

  // Torso outline (subtle frame behind garment)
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

// Helper for crisp rounded card border + fill drawn via canvas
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

    // Helper to render split-colored "fitntry" wordmark cleanly without raw asterisks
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
  // Scene 1: Problem hook
  hook(s) {
    const { w, h, top } = s.safe;
    const u = Math.min(w, h) / 100;
    const accent = s.color('accent');
    const purple = s.color('purple');
    const pink = s.color('pink');
    const muted = s.color('muted');

    s.camera([]);

    // Ambient midnight glows
    s.draw({ at: -1 }, (ctx) => {
      drawGlow(ctx, s.cx - w * 0.24, s.cy + h * 0.14, u * 48, purple, 0.2);
      drawGlow(ctx, s.cx + w * 0.24, s.cy + h * 0.14, u * 48, pink, 0.16);
      drawGlow(ctx, s.cx, top + h * 0.18, u * 42, accent, 0.12);
    });

    // Small eyebrow label at top
    s.text('ONLINE SHOPPING PROBLEM', {
      x: s.cx,
      y: top + h * 0.11,
      size: u * 3.0,
      font: 'mono',
      color: accent,
      bold: true,
      at: -1,
    });

    // Bold headline visible on frame 0 for thumbnail
    s.title('Stop *guessing* online', {
      x: s.cx,
      y: top + h * 0.25,
      size: u * 10.2,
      at: -1,
    });

    // Subtle supporting line visible early so opening 3 seconds feel balanced
    s.text('Every online clothes order comes down to two questions', {
      x: s.cx,
      y: top + h * 0.365,
      size: u * 3.8,
      color: muted,
      at: 0.45,
      sfx: false,
    });

    // Two sleek side-by-side pain-point cards
    const cardW = w * 0.37;
    const cardH = h * 0.43;
    const gap = w * 0.055;
    const leftCx = s.cx - cardW / 2 - gap / 2;
    const rightCx = s.cx + cardW / 2 + gap / 2;
    const cardCy = top + h * 0.69;

    // Left card: Will it look right?
    s.group({ x: leftCx, y: cardCy, at: '#look', enter: 'rise' }, () => {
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
        at: '#look',
        sfx: false,
      });
      s.text('Will it look right?', {
        x: 0,
        y: cardH * 0.14,
        size: u * 5.6,
        bold: true,
        color: 'ink',
        at: '#look',
        sfx: false,
      });
      s.text('Product photos rarely show\nhow clothes look on you', {
        x: 0,
        y: cardH * 0.32,
        size: u * 3.7,
        color: muted,
        lineHeight: 1.3,
        at: '#look',
        sfx: false,
      });
    });

    // Right card: Which size fits?
    s.group({ x: rightCx, y: cardCy, at: '#size', enter: 'rise' }, () => {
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
        at: '#size',
        sfx: false,
      });
      s.text('Which size fits?', {
        x: 0,
        y: cardH * 0.14,
        size: u * 5.6,
        bold: true,
        color: 'ink',
        at: '#size',
        sfx: false,
      });
      s.text('S, M, L, and XL fit differently\nacross every fashion store', {
        x: 0,
        y: cardH * 0.32,
        size: u * 3.7,
        color: muted,
        lineHeight: 1.3,
        at: '#size',
        sfx: false,
      });
    });
  },

  // Scene 2: Reveal fitntry browser extension inside mock e-commerce store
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

    // Ambient background glow
    s.draw({ at: 0 }, (ctx) => {
      drawGlow(ctx, left + w * 0.2, s.cy, u * 50, accent, 0.22);
      drawGlow(ctx, left + w * 0.72, s.cy + h * 0.04, u * 58, purple, 0.18);
    });

    // Left column: Brand lockup
    const brandX = left + w * 0.02;
    const brandCenter = brandX + w * 0.16;

    s.draw({ x: brandCenter, y: s.cy - u * 21, at: 'fitntry', enter: 'pop', box: { x: 0, y: 0, w: 96, h: 96 } }, (ctx) => {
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
      at: 'fitntry',
      sfx: false,
    });

    s.draw({
      x: brandCenter,
      y: s.cy - u * 3.5,
      at: 'fitntry',
      enter: 'fade',
      box: { x: 0, y: 0, w: 380, h: 120 },
    }, (ctx) => {
      drawWordmark(ctx, u * 11.8, ink, accent);
    });

    s.text('AI Virtual Try-On &\nSmart Size Assistant', {
      x: brandCenter,
      y: s.cy + u * 11.5,
      size: u * 4.2,
      color: muted,
      lineHeight: 1.35,
      at: '#ext',
    });

    // Sleek inline-icon Browser Extension badge
    s.box('', {
      x: brandCenter,
      y: s.cy + u * 27.5,
      w: u * 44,
      h: u * 9.5,
      color: 'teal',
      radius: 999,
      width: 2.2,
      at: '#ext',
      sfx: false,
    });
    s.icon('puzzle', {
      x: brandCenter - u * 15.8,
      y: s.cy + u * 27.5,
      size: u * 4.0,
      color: teal,
      at: '#ext',
      sfx: false,
    });
    s.text('Browser Extension', {
      x: brandCenter + u * 2.5,
      y: s.cy + u * 27.5,
      size: u * 3.4,
      bold: true,
      color: ink,
      at: '#ext',
      sfx: false,
    });

    // Right column: Interactive mock e-commerce product browser
    const bX = left + w * 0.37;
    const bY = top + h * 0.08;
    const bW = w * 0.61;
    const bH = h * 0.84;

    const btnX = bX + bW * 0.48;
    const btnY = bY + bH * 0.69;
    const btnW = bW * 0.45;
    const btnH = 74;
    const clickTime = s.time('#click') + 1.05;

    ui.browser(bX, bY, bW, bH, {
      url: 'store.example/linen-overshirt',
      at: 0.25,
      sfx: 'pop',
    }, (px, py, pw, ph) => {
      // Dark interior card backdrop
      s.draw({ at: 0.25 }, (ctx) => {
        drawCardSurface(ctx, px + 2, py + 2, pw - 4, ph - 4, {
          radius: 14,
          fill: 'rgba(13, 18, 36, 0.92)',
          border: 'rgba(148, 163, 184, 0.14)',
          lineWidth: 1.5,
        });
      });

      // Product image box (left side inside browser)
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

        // Sparkle scan overlay after click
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

      // Product details (right side inside browser)
      const dx = imgX + imgW + 38;
      const dy = py + 46;

      ui.pill('ONLINE STORE', dx, dy, 'purple', { size: 24 });
      ui.text('Tailored Overshirt', dx, dy + 64, {
        size: 40,
        weight: 700,
        color: ink,
      });
      ui.text('Everyday cotton blend', dx, dy + 116, {
        size: 27,
        color: muted,
      });

      // Size label & chips inside product page
      ui.text('SELECT SIZE', dx, dy + 180, {
        size: 24,
        weight: 600,
        color: muted,
        tracking: 1.4,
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

      // Primary fitntry CTA button
      ui.button('Try On with fitntry', btnX, btnY, btnW, btnH, {
        variant: 'primary',
        icon: 'sparkles',
        color: accent,
        press: ui.press(clickTime),
      });

      // Active confirmation pill after click
      if (s.t >= clickTime + 0.15) {
        ui.pill('Virtual try-on active!', btnX + btnW / 2, btnY + btnH + 40, 'green', {
          align: 'center',
          dot: true,
          pulse: true,
          size: 25,
        });
      }
    });

    // Animated cursor clicking the fitntry button on #click
    const cursorStartX = bX + bW * 0.86;
    const cursorStartY = bY + bH * 0.32;
    ui.cursor([
      { at: '#click', x: cursorStartX, y: cursorStartY, dur: 0.1 },
      { at: s.time('#click') + 0.15, x: btnX + btnW * 0.54, y: btnY + btnH * 0.52, dur: 0.78, arc: -0.25 },
      { at: clickTime, click: true },
    ], { out: clickTime + 1.5 });

    // Subtle sparkle sound right when virtual try-on activates
    s.sfx('sparkle', clickTime + 0.12, { gain: 0.5 });
  },

  // Scene 3: Dual core features — Virtual Try-On + Ideal Clothing Size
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

    const previewAt = s.time('#preview');
    const idealAt = s.time('#ideal');

    // Ambient glow behind panels
    s.draw({ at: 0 }, (ctx) => {
      drawGlow(ctx, leftCx, panelCy, u * 54, purple, 0.22);
      if (s.t >= s.time('#sizing')) {
        drawGlow(ctx, rightCx, panelCy, u * 54, teal, 0.22);
      }
    });

    // Header
    s.text('Two problems. *One* extension.', {
      x: s.cx,
      y: top + h * 0.09,
      size: u * 6.8,
      font: 'display',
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
      at: 0.15,
    });

    // Sleek inline-icon pill badge
    s.box('', {
      x: leftCx,
      y: panelCy - panelH * 0.375,
      w: u * 44,
      h: u * 9.0,
      color: 'purple',
      radius: 999,
      width: 2.0,
      at: 0.2,
      sfx: false,
    });
    s.icon('sparkles', {
      x: leftCx - u * 15.2,
      y: panelCy - panelH * 0.375,
      size: u * 3.8,
      color: purple,
      at: 0.2,
      sfx: false,
    });
    s.text('AI Virtual Try-On', {
      x: leftCx + u * 2.4,
      y: panelCy - panelH * 0.375,
      size: u * 3.4,
      bold: true,
      color: ink,
      at: 0.2,
      sfx: false,
    });

    // Stylized shopper silhouette + garment overlay + animated AI scan beam
    s.draw({
      x: leftCx,
      y: panelCy + u * 2.5,
      at: 0.25,
      box: { x: 0, y: 0, w: 310, h: 360 },
    }, (ctx) => {
      drawSilhouette(ctx, 0, 12, 0.92, 'rgba(148, 163, 184, 0.45)', 'rgba(30, 41, 69, 0.58)');

      // Garment fades in sharply on #preview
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

      // Sweeping scan line
      if (s.t >= 0.4) {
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

        // Corner scan brackets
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

    s.text('Preview outfits before you check out', {
      x: leftCx,
      y: panelCy + panelH * 0.41,
      size: u * 3.7,
      color: muted,
      at: '#preview',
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
      at: '#sizing',
    });

    // Sleek inline-icon pill badge
    s.box('', {
      x: rightCx,
      y: panelCy - panelH * 0.375,
      w: u * 48,
      h: u * 9.0,
      color: 'teal',
      radius: 999,
      width: 2.0,
      at: '#sizing',
      sfx: false,
    });
    s.icon('ruler', {
      x: rightCx - u * 17.5,
      y: panelCy - panelH * 0.375,
      size: u * 3.7,
      color: teal,
      at: '#sizing',
      sfx: false,
    });
    s.text('Ideal Size Suggestion', {
      x: rightCx + u * 2.4,
      y: panelCy - panelH * 0.375,
      size: u * 3.4,
      bold: true,
      color: ink,
      at: '#sizing',
      sfx: false,
    });

    s.text('Which size fits best?', {
      x: rightCx,
      y: panelCy - panelH * 0.20,
      size: u * 4.9,
      bold: true,
      color: ink,
      at: '#sizing',
      sfx: false,
    });

    // Four sleek size cards: S, M, L, XL
    const sizes = ['S', 'M', 'L', 'XL'];
    const chipW = panelW * 0.19;
    const chipH = u * 15.5;
    const chipGap = panelW * 0.035;
    const totalChipW = sizes.length * chipW + (sizes.length - 1) * chipGap;
    const startX = rightCx - totalChipW / 2 + chipW / 2;
    const chipY = panelCy - u * 1.5;
    const mX = startX + (chipW + chipGap);

    s.draw({
      at: '#sizing',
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
        ctx.fillText(label, 0, isIdeal ? -u * 0.8 : 0);

        if (isIdeal) {
          ctx.fillStyle = green;
          ctx.font = `700 ${Math.round(u * 2.2)}px system-ui, -apple-system, sans-serif`;
          ctx.fillText('BEST FIT', 0, u * 4.4);
        }

        ctx.restore();
      });
    });

    // Sleek inline-icon recommendation banner
    s.box('', {
      x: rightCx,
      y: panelCy + panelH * 0.23,
      w: panelW * 0.76,
      h: u * 10.5,
      color: 'green',
      radius: 18,
      width: 2.5,
      at: '#ideal',
      enter: 'pop',
    });
    s.icon('check-circle', {
      x: rightCx - panelW * 0.31,
      y: panelCy + panelH * 0.23,
      size: u * 4.5,
      color: green,
      at: '#ideal',
      sfx: false,
    });
    s.text('Recommended: Size M', {
      x: rightCx + u * 3.2,
      y: panelCy + panelH * 0.23,
      size: u * 4.2,
      bold: true,
      color: ink,
      at: '#ideal',
      sfx: false,
    });

    s.text('No more size guesswork', {
      x: rightCx,
      y: panelCy + panelH * 0.41,
      size: u * 3.7,
      color: muted,
      at: '#ideal',
      sfx: false,
    });

    s.sfx('ding', idealAt + 0.05, { gain: 0.55 });
    s.burst({ x: mX, y: chipY - chipH * 0.3, at: idealAt + 0.05, count: 16, colors: [green, teal, accent] });
  },

  // Scene 4: Strong brand outro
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

    // Top 3 sleek inline-icon value pills connected by arrows
    const rowY = top + h * 0.24;
    const xs = s.row(3, { width: w * 0.72 });
    const pillW = u * 36;
    const pillH = u * 9.5;
    const pillars = [
      { id: 'p0', label: 'Virtual try-on', icon: 'sparkles', iconOffset: -11.6, color: 'purple', iconHex: purple, at: 0.15 },
      { id: 'p1', label: 'Ideal size', icon: 'ruler', iconOffset: -9.0, color: 'green', iconHex: green, at: '#size' },
      { id: 'p2', label: 'Shop smarter', icon: 'shopping-bag', iconOffset: -11.8, color: 'teal', iconHex: teal, at: '#brand' },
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
        size: u * 3.9,
        color: p.iconHex,
        at: p.at,
        sfx: false,
      });
      s.text(p.label, {
        x: xs[i] + u * 2.4,
        y: rowY,
        size: u * 3.6,
        bold: true,
        color: ink,
        at: p.at,
        sfx: false,
      });
      if (i > 0) {
        s.arrow(pillars[i - 1].id, p.id, { at: p.at, color: 'muted', width: 3, sfx: false });
      }
    });

    // Hero brand lockup
    s.draw({
      x: s.cx,
      y: top + h * 0.49,
      at: '#brand',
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
      at: '#brand',
      sfx: false,
    });

    s.draw({
      x: s.cx,
      y: top + h * 0.675,
      at: '#brand',
      enter: 'fade',
      box: { x: 0, y: 0, w: 560, h: 165 },
    }, (ctx) => {
      drawWordmark(ctx, u * 16.5, ink, accent);
    });

    s.text('AI Virtual Clothing Try-On & Size Assistant', {
      x: s.cx,
      y: top + h * 0.84,
      size: u * 4.6,
      color: muted,
      at: '#brand',
      sfx: false,
    });

    s.sfx('chime', s.time('#brand') + 0.15, { gain: 0.5 });
  },
};
