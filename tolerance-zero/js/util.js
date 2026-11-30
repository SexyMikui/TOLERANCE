/* TOLÉRANCE ZÉRO — utilitaires, bruit et textures procédurales */
(function () {
  'use strict';
  const TZ = (window.TZ = window.TZ || {});

  TZ.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  TZ.lerp = (a, b, t) => a + (b - a) * t;
  TZ.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  TZ.rand = (a, b) => a + Math.random() * (b - a);
  TZ.randi = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  TZ.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  TZ.angDiff = (a, b) => {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  };
  TZ.dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
  TZ.smooth = (t) => t * t * (3 - 2 * t);

  /* ---------- RNG déterministe ---------- */
  TZ.rng = function (seed) {
    let s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };

  /* ---------- bruit de valeur 2D périodique ---------- */
  function makeNoise(seed, period) {
    const r = TZ.rng(seed);
    const P = period;
    const g = new Float32Array(P * P);
    for (let i = 0; i < g.length; i++) g[i] = r();
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y);
      const xf = x - xi, yf = y - yi;
      const x0 = ((xi % P) + P) % P, y0 = ((yi % P) + P) % P;
      const x1 = (x0 + 1) % P, y1 = (y0 + 1) % P;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = g[y0 * P + x0], b = g[y0 * P + x1], c = g[y1 * P + x0], d = g[y1 * P + x1];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }
  TZ.fbm = function (seed, size, baseFreq, octaves) {
    const noises = [];
    for (let o = 0; o < octaves; o++) noises.push(makeNoise(seed + o * 101, baseFreq << o));
    const out = new Float32Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        let v = 0, amp = 0.5, tot = 0;
        for (let o = 0; o < octaves; o++) {
          const f = (baseFreq << o) / size;
          v += noises[o](x * f, y * f) * amp;
          tot += amp;
          amp *= 0.5;
        }
        out[y * size + x] = v / tot;
      }
    }
    return out;
  };

  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h || w;
    return c;
  }
  TZ.canvas = canvas;

  function toTex(c, rx, ry, srgb) {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    t.anisotropy = 8;
    if (srgb !== false) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  TZ.toTex = toTex;

  /* applique un champ de bruit en modulant une couleur */
  function paintNoise(ctx, size, field, base, amp, contrast) {
    const img = ctx.getImageData(0, 0, size, size);
    const d = img.data;
    for (let i = 0; i < size * size; i++) {
      const n = (field[i] - 0.5) * (contrast || 1);
      const k = 1 + n * amp;
      d[i * 4] = TZ.clamp(d[i * 4] * k, 0, 255);
      d[i * 4 + 1] = TZ.clamp(d[i * 4 + 1] * k, 0, 255);
      d[i * 4 + 2] = TZ.clamp(d[i * 4 + 2] * k, 0, 255);
    }
    ctx.putImageData(img, 0, 0);
  }

  const T = (TZ.tex = {});

  TZ.buildTextures = function (quality) {
    const big = quality === 'low' ? 512 : 1024;
    const r = TZ.rng(1337);

    /* ---- sol : béton peint époxy gris-vert, taches d'huile, rayures ---- */
    {
      const S = big;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#6a716c';
      x.fillRect(0, 0, S, S);
      paintNoise(x, S, TZ.fbm(11, S, 4, 6), 0, 0.38, 1.2);
      // usure de la peinture : zones plus claires (béton nu)
      for (let i = 0; i < 40; i++) {
        const px = r() * S, py = r() * S, rad = 20 + r() * 120;
        const g = x.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, 'rgba(150,150,140,0.35)');
        g.addColorStop(1, 'rgba(150,150,140,0)');
        x.fillStyle = g;
        x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      }
      // taches d'huile
      for (let i = 0; i < 16; i++) {
        const px = r() * S, py = r() * S, rad = 20 + r() * 110;
        const g = x.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, 'rgba(15,14,10,0.4)');
        g.addColorStop(0.5, 'rgba(20,18,12,0.18)');
        g.addColorStop(1, 'rgba(20,18,12,0)');
        x.fillStyle = g;
        x.beginPath();
        x.ellipse(px, py, rad, rad * (0.5 + r() * 0.6), r() * 3, 0, Math.PI * 2);
        x.fill();
      }
      // rayures
      x.lineCap = 'round';
      for (let i = 0; i < 420; i++) {
        const px = r() * S, py = r() * S, l = 5 + r() * 60, a = r() * Math.PI;
        x.strokeStyle = r() < 0.5 ? 'rgba(200,200,190,0.18)' : 'rgba(10,10,10,0.22)';
        x.lineWidth = 0.5 + r() * 1.5;
        x.beginPath();
        x.moveTo(px, py);
        x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
        x.stroke();
      }
      // joints de dalle
      x.strokeStyle = 'rgba(20,20,20,0.6)';
      x.lineWidth = 2;
      x.strokeRect(0, 0, S, S);
      T.floor = toTex(c, 1, 1);

      // rugosité : huile = brillant
      const c2 = canvas(S / 2), y = c2.getContext('2d');
      const n2 = TZ.fbm(12, S / 2, 8, 4);
      const img = y.createImageData(S / 2, S / 2);
      for (let i = 0; i < n2.length; i++) {
        const v = 120 + n2[i] * 120;
        img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
        img.data[i * 4 + 3] = 255;
      }
      y.putImageData(img, 0, 0);
      T.floorRough = toTex(c2, 1, 1, false);
    }

    /* ---- mur en parpaings ---- */
    {
      const S = 512;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#8b8d88';
      x.fillRect(0, 0, S, S);
      const bw = S / 4, bh = S / 10;
      for (let row = 0; row < 10; row++) {
        const off = row % 2 ? bw / 2 : 0;
        for (let col = -1; col < 5; col++) {
          const v = 120 + r() * 30;
          x.fillStyle = `rgb(${v},${v + 2},${v - 4})`;
          x.fillRect(col * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
        }
      }
      paintNoise(x, S, TZ.fbm(21, S, 16, 5), 0, 0.22, 1.2);
      // coulures de crasse
      for (let i = 0; i < 70; i++) {
        const px = r() * S, len = 30 + r() * 220;
        const g = x.createLinearGradient(0, 0, 0, len);
        g.addColorStop(0, 'rgba(30,25,15,0.35)');
        g.addColorStop(1, 'rgba(30,25,15,0)');
        x.fillStyle = g;
        x.fillRect(px, r() * S * 0.5, 1 + r() * 4, len);
      }
      T.wall = toTex(c, 1, 1);
    }

    /* ---- acier brossé ---- */
    {
      const S = 256;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#9a9ea3';
      x.fillRect(0, 0, S, S);
      for (let i = 0; i < 900; i++) {
        const v = 130 + r() * 90;
        x.strokeStyle = `rgba(${v},${v},${v + 5},0.25)`;
        x.beginPath();
        const yy = r() * S;
        x.moveTo(0, yy);
        x.lineTo(S, yy + (r() - 0.5) * 3);
        x.stroke();
      }
      paintNoise(x, S, TZ.fbm(31, S, 4, 4), 0, 0.35, 1.2);
      T.metal = toTex(c, 1, 1);
    }

    /* ---- peinture machine écaillée (teinte via material.color) ---- */
    {
      const S = 512;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#d8d8d4';
      x.fillRect(0, 0, S, S);
      paintNoise(x, S, TZ.fbm(41, S, 8, 5), 0, 0.3, 1.3);
      // éclats de peinture (métal sombre)
      for (let i = 0; i < 45; i++) {
        const px = r() * S, py = r() * S, rad = 1 + r() * 5;
        x.fillStyle = r() < 0.6 ? 'rgba(60,55,50,0.75)' : 'rgba(120,70,40,0.6)';
        x.beginPath();
        x.ellipse(px, py, rad, rad * (0.4 + r()), r() * 3, 0, Math.PI * 2);
        x.fill();
      }
      // traces de doigts huileux / crasse vers le bas
      const g = x.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.7, 'rgba(25,20,10,0.12)');
      g.addColorStop(1, 'rgba(25,20,10,0.45)');
      x.fillStyle = g;
      x.fillRect(0, 0, S, S);
      T.paint = toTex(c, 1, 1);
    }

    /* ---- rouille ---- */
    {
      const S = 256;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#6b3d22';
      x.fillRect(0, 0, S, S);
      paintNoise(x, S, TZ.fbm(51, S, 8, 6), 0, 1.0, 1.8);
      for (let i = 0; i < 300; i++) {
        x.fillStyle = r() < 0.5 ? 'rgba(150,80,30,0.4)' : 'rgba(30,15,8,0.5)';
        x.fillRect(r() * S, r() * S, 1 + r() * 4, 1 + r() * 4);
      }
      T.rust = toTex(c, 1, 1);
    }

    /* ---- bandes de danger jaune/noir ---- */
    {
      const S = 256;
      const c = canvas(S, 64), x = c.getContext('2d');
      x.fillStyle = '#e2b416';
      x.fillRect(0, 0, S, 64);
      x.fillStyle = '#151515';
      for (let i = -2; i < 10; i++) {
        x.beginPath();
        x.moveTo(i * 40, 64);
        x.lineTo(i * 40 + 20, 64);
        x.lineTo(i * 40 + 84, 0);
        x.lineTo(i * 40 + 64, 0);
        x.fill();
      }
      for (let i = 0; i < 400; i++) {
        x.fillStyle = 'rgba(60,60,60,0.35)';
        x.fillRect(r() * S, r() * 64, 1 + r() * 3, 1 + r() * 2);
      }
      T.hazard = toTex(c, 1, 1);
    }

    /* ---- bois d'établi (hêtre massif taché) ---- */
    {
      const S = 256;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#9b7148';
      x.fillRect(0, 0, S, S);
      for (let i = 0; i < 16; i++) {
        x.fillStyle = `rgba(${90 + r() * 50},${60 + r() * 30},${35 + r() * 20},0.6)`;
        x.fillRect(0, i * 16, S, 15);
      }
      for (let i = 0; i < 260; i++) {
        x.strokeStyle = 'rgba(60,35,15,0.25)';
        x.beginPath();
        const yy = r() * S;
        x.moveTo(0, yy);
        x.bezierCurveTo(S / 3, yy + (r() - 0.5) * 8, (2 * S) / 3, yy + (r() - 0.5) * 8, S, yy);
        x.stroke();
      }
      for (let i = 0; i < 25; i++) {
        const px = r() * S, py = r() * S, rad = 6 + r() * 26;
        const g = x.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, 'rgba(20,15,5,0.6)');
        g.addColorStop(1, 'rgba(20,15,5,0)');
        x.fillStyle = g;
        x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      }
      T.wood = toTex(c, 1, 1);
    }

    /* ---- tôle / plafond sombre ---- */
    {
      const S = 256;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#4a4e52';
      x.fillRect(0, 0, S, S);
      for (let i = 0; i < 8; i++) {
        x.fillStyle = 'rgba(0,0,0,0.35)';
        x.fillRect(i * 32, 0, 6, S);
        x.fillStyle = 'rgba(255,255,255,0.06)';
        x.fillRect(i * 32 + 8, 0, 4, S);
      }
      paintNoise(x, S, TZ.fbm(61, S, 8, 4), 0, 0.5, 1.4);
      T.sheet = toTex(c, 1, 1);
    }

    /* ---- marbre de métrologie ---- */
    {
      const S = 256;
      const c = canvas(S), x = c.getContext('2d');
      x.fillStyle = '#2d2f33';
      x.fillRect(0, 0, S, S);
      paintNoise(x, S, TZ.fbm(71, S, 8, 6), 0, 0.9, 1.6);
      for (let i = 0; i < 600; i++) {
        x.fillStyle = 'rgba(200,200,210,0.25)';
        x.fillRect(r() * S, r() * S, 1, 1);
      }
      T.granite = toTex(c, 1, 1);
    }

    /* ---- écran de commande numérique ---- */
    T.screens = [];
    const gcode = [
      'O0666 (TOLERANCE ZERO)', 'N10 G21 G90 G40', 'N20 T0101 M06', 'N30 G96 S180 M03',
      'N40 G00 X52. Z2.', 'N50 G71 U1.5 R0.5', 'N60 G71 P70 Q130', 'N70 G01 X20. F0.2',
      'N80 Z-15.', 'N90 X30. Z-25.', 'N100 G02 X40. Z-30. R5.', 'N110 G01 Z-60.',
      'N120 X52.', 'N130 G70 P70 Q130', 'N140 M05', 'N150 M30', '%'
    ];
    for (let k = 0; k < 4; k++) {
      const c = canvas(256, 192), x = c.getContext('2d');
      x.fillStyle = '#020a06';
      x.fillRect(0, 0, 256, 192);
      x.fillStyle = '#0d3';
      x.font = 'bold 12px monospace';
      x.fillText(k === 3 ? 'ALARME 1013 : HORS TOLERANCE' : 'PROG ' + (k + 1) + '  MODE AUTO', 8, 16);
      x.fillStyle = k === 3 ? '#f33' : '#3f7';
      for (let i = 0; i < 12; i++) x.fillText(gcode[(i + k * 3) % gcode.length], 8, 34 + i * 13);
      x.strokeStyle = '#1a6';
      x.strokeRect(2, 2, 252, 188);
      x.fillStyle = 'rgba(0,255,100,0.05)';
      for (let i = 0; i < 192; i += 3) x.fillRect(0, i, 256, 1);
      T.screens.push(toTex(c, 1, 1));
    }

    /* ---- panneaux ---- */
    function sign(lines, bg, fg, icon) {
      const c = canvas(256, 320), x = c.getContext('2d');
      x.fillStyle = '#f2f2ee';
      x.fillRect(0, 0, 256, 320);
      x.fillStyle = bg;
      x.beginPath();
      x.arc(128, 110, 90, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = '#fff';
      x.font = 'bold 90px sans-serif';
      x.textAlign = 'center';
      x.fillText(icon, 128, 142);
      x.fillStyle = fg;
      x.font = 'bold 26px sans-serif';
      lines.forEach((l, i) => x.fillText(l, 128, 240 + i * 30));
      paintNoise(x, 256, TZ.fbm(81 + lines.length, 256, 8, 3), 0, 0.25, 1);
      return toTex(c, 1, 1);
    }
    T.signGlasses = sign(['LUNETTES', 'OBLIGATOIRES'], '#1f5fbf', '#123', '👓');
    T.signDanger = sign(['PIÈCES EN', 'ROTATION'], '#d22', '#300', '⚠');
    T.signGloves = sign(['PAS DE GANTS', 'SUR LES TOURS'], '#d22', '#300', '✋');

    {
      const c = canvas(1024, 256), x = c.getContext('2d');
      x.fillStyle = '#183d6b';
      x.fillRect(0, 0, 1024, 256);
      x.fillStyle = '#fff';
      x.font = 'bold 84px sans-serif';
      x.fillText('ATELIER GMP', 40, 120);
      x.font = '38px sans-serif';
      x.fillStyle = '#f26b1d';
      x.fillText('IUT de Nantes — Génie Mécanique & Productique', 40, 190);
      paintNoise(x, 256, TZ.fbm(91, 256, 8, 3), 0, 0.2, 1);
      T.signAtelier = toTex(c, 1, 1);
    }
    {
      // graffiti sinistre
      const c = canvas(1024, 256), x = c.getContext('2d');
      x.clearRect(0, 0, 1024, 256);
      x.font = 'bold 120px Impact, sans-serif';
      x.fillStyle = 'rgba(120,8,8,0.92)';
      x.save();
      x.translate(40, 170);
      x.rotate(-0.03);
      x.fillText('HORS TOLÉRANCE', 0, 0);
      x.restore();
      for (let i = 0; i < 40; i++) {
        const px = 60 + r() * 900, len = 20 + r() * 80;
        x.fillStyle = 'rgba(110,6,6,0.85)';
        x.fillRect(px, 150 + r() * 30, 3 + r() * 4, len);
      }
      T.graffiti = toTex(c, 1, 1);
    }
    {
      const c = canvas(512, 256), x = c.getContext('2d');
      x.clearRect(0, 0, 512, 256);
      x.font = 'bold 64px Impact, sans-serif';
      x.fillStyle = 'rgba(115,8,8,0.9)';
      x.fillText('IT ± 0', 60, 120);
      x.font = 'bold 34px Impact, sans-serif';
      x.fillText('PERSONNE NE SORT', 40, 190);
      T.graffiti2 = toTex(c, 1, 1);
    }

    /* ---- décalcomanies ---- */
    {
      const c = canvas(128), x = c.getContext('2d');
      for (let i = 0; i < 14; i++) {
        const px = 64 + (r() - 0.5) * 60, py = 64 + (r() - 0.5) * 60, rad = 4 + r() * 22;
        x.fillStyle = 'rgba(90,0,0,0.85)';
        x.beginPath();
        x.arc(px, py, rad, 0, Math.PI * 2);
        x.fill();
      }
      T.blood = toTex(c, 1, 1);
    }
    {
      const c = canvas(64, 128), x = c.getContext('2d');
      x.fillStyle = 'rgba(255,255,255,1)';
      x.beginPath();
      x.ellipse(32, 44, 16, 30, 0, 0, Math.PI * 2);
      x.fill();
      x.beginPath();
      x.ellipse(32, 100, 13, 18, 0, 0, Math.PI * 2);
      x.fill();
      T.footprint = toTex(c, 1, 1, false);
    }
    {
      const c = canvas(64), x = c.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.3, 'rgba(255,255,255,0.5)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
      T.glow = toTex(c, 1, 1, false);
    }
    {
      // cône de lumière volumétrique (dégradé vertical)
      const c = canvas(64, 256), x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 256);
      T.cone = toTex(c, 1, 1, false);
      T.cone.wrapS = T.cone.wrapT = THREE.ClampToEdgeWrapping;
    }
    {
      // rideau de soudure (PVC rouge translucide)
      const c = canvas(128, 256), x = c.getContext('2d');
      for (let i = 0; i < 8; i++) {
        x.fillStyle = i % 2 ? 'rgba(170,40,20,0.8)' : 'rgba(150,30,15,0.8)';
        x.fillRect(i * 16, 0, 16, 256);
        x.fillStyle = 'rgba(0,0,0,0.25)';
        x.fillRect(i * 16 + 15, 0, 1, 256);
      }
      T.curtain = toTex(c, 1, 1);
    }
  };
})();
