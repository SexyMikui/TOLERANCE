/* TOLÉRANCE ZÉRO — personnages : étudiants (survivants) et l'Opérateur (tueur) */
(function () {
  'use strict';
  const TZ = window.TZ;

  const matCache = {};
  function mat(color, o) {
    const key = color + JSON.stringify(o || {});
    if (!matCache[key]) matCache[key] = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0 }, o || {}));
    return matCache[key];
  }
  function mesh(geo, m, x, y, z, parent) {
    const me = new THREE.Mesh(geo, m);
    me.position.set(x || 0, y || 0, z || 0);
    me.castShadow = true;
    me.receiveShadow = true;
    if (parent) parent.add(me);
    return me;
  }
  function group(x, y, z, parent) {
    const g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0);
    if (parent) parent.add(g);
    return g;
  }
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  /* boîte arrondie (via sphère aplatie) pour têtes/mains */
  const R = (w, h, d, s) => {
    const g = new THREE.SphereGeometry(0.5, s || 14, s ? Math.max(6, s - 4) : 10);
    g.scale(w, h, d);
    return g;
  };
  /* membre effilé : cylindre posé sous son pivot */
  const limb = (rTop, rBot, len, m, parent, seg) => {
    const g = new THREE.CylinderGeometry(rTop, rBot, len, seg || 10);
    g.translate(0, -len / 2, 0);
    return mesh(g, m, 0, 0, 0, parent);
  };

  /* ---------- aura (silhouette visible à travers les murs) ---------- */
  const auraMats = {};
  function auraMat(color) {
    if (!auraMats[color]) {
      auraMats[color] = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.32, depthTest: false, depthWrite: false });
      auraMats[color].userData.lin = true;
    }
    return auraMats[color];
  }
  function addAura(rig) {
    const list = [];
    rig.root.traverse((o) => { if (o.isMesh && !o.userData.noAura) list.push(o); });
    rig.auras = list.map((o) => {
      const a = new THREE.Mesh(o.geometry, auraMat(0xffffff));
      a.renderOrder = 999;
      a.visible = false;
      a.userData.noAura = true;
      a.frustumCulled = false;
      o.add(a);
      return a;
    });
    rig.auraColor = null;
    rig.setAura = function (color) {
      if (color === rig.auraColor) return;
      rig.auraColor = color;
      for (const a of rig.auras) {
        a.visible = color != null;
        if (color != null) a.material = auraMat(color);
      }
    };
  }

  /* ================= étudiant ================= */
  const STUDENTS = [
    { name: 'Léa', coat: 0xe9ecef, pants: 0x2c3e5c, skin: 0xf0c8a8, hair: 0x5a3220, long: true, pitch: 1.25, shoe: 0xf2f2f2, desc: 'Option Conception — rapide pour enjamber' },
    { name: 'Hugo', coat: 0x1d3557, pants: 0x3a3a3a, skin: 0xe8b894, hair: 0x1a1410, long: false, pitch: 0.8, shoe: 0x222222, desc: 'Bleu de travail — répare plus vite' },
    { name: 'Inès', coat: 0xe6e6e0, pants: 0x1c1c22, skin: 0x9a6a48, hair: 0x0e0a08, long: true, pitch: 1.15, shoe: 0x8a2a2a, desc: 'Métrologue — tests de cote plus faciles' },
    { name: 'Mathis', coat: 0x5b6b3a, pants: 0x34404a, skin: 0xf3cfb3, hair: 0xc89a4a, long: false, pitch: 0.9, shoe: 0x4a3a2a, desc: 'Alternant — soigne plus vite' }
  ];
  TZ.STUDENTS = STUDENTS;

  /* tour (lathe) : profil [rayon, y] → solide de révolution aplati en z */
  function lathe(pts, sz, seg) {
    const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg || 18);
    g.scale(1, 1, sz || 1);
    g.computeVertexNormals();
    return g;
  }
  /* pan de tissu courbe (arc de cylindre ouvert) qui pend sous son pivot */
  function flap(rTop, rBot, len, start, arc, m, parent, sz) {
    const g = new THREE.CylinderGeometry(rTop, rBot, len, 8, 3, true, start, arc);
    g.translate(0, -len / 2, 0);
    g.scale(1, 1, sz || 1);
    const me = mesh(g, m, 0, 0, 0, parent);
    return me;
  }

  TZ.makeStudent = function (def) {
    const root = new THREE.Group();
    const body = group(0, 0, 0, root);
    const hips = group(0, 0.95, 0, body);
    const coatM = mat(def.coat, { roughness: 0.85, side: THREE.DoubleSide });
    const pantsM = mat(def.pants, { roughness: 0.9 });
    const skinM = mat(def.skin, { roughness: 0.55 });
    const hairM = mat(def.hair, { roughness: 0.75 });
    const shoeM = mat(def.shoe, { roughness: 0.6 });
    const soleM = mat(0x1a1a1a, { roughness: 0.9 });
    const shirtM = mat(def.coat === 0x1d3557 ? 0x2a2a2a : 0x3b4a5c, { roughness: 0.9 });

    // bassin
    mesh(lathe([[0.0, -0.1], [0.15, -0.09], [0.17, 0.0], [0.16, 0.08], [0.0, 0.1]], 0.68, 14), pantsM, 0, -0.02, 0, hips);
    const legs = [];
    for (const s of [-1, 1]) {
      const hip = group(s * 0.09, -0.06, 0, hips);
      limb(0.072, 0.055, 0.44, pantsM, hip, 12);
      const knee = group(0, -0.44, 0, hip);
      mesh(new THREE.SphereGeometry(0.056, 10, 8), pantsM, 0, 0, 0, knee);
      limb(0.055, 0.042, 0.41, pantsM, knee, 12);
      const shoe = mesh(R(0.105, 0.085, 0.26, 12), shoeM, 0, -0.43, 0.045, knee);
      mesh(B(0.1, 0.025, 0.25), soleM, 0, -0.475, 0.045, knee);
      shoe.userData.foot = true;
      legs.push({ hip, knee });
    }
    const torso = group(0, 0.02, 0, hips);
    // blouse : buste tourné
    mesh(lathe([[0.18, -0.14], [0.175, 0.0], [0.17, 0.12], [0.19, 0.3], [0.2, 0.42], [0.185, 0.5], [0.13, 0.57], [0.06, 0.6], [0.0, 0.61]], 0.62, 18), coatM, 0, 0, 0, torso);
    // ouverture de la blouse (t-shirt) + col
    mesh(B(0.09, 0.42, 0.02), shirtM, 0, 0.25, 0.118, torso);
    for (const s of [-1, 1]) {
      const lap = mesh(B(0.07, 0.2, 0.015), coatM, s * 0.06, 0.48, 0.115, torso);
      lap.rotation.z = s * 0.35;
      lap.rotation.x = -0.15;
    }
    mesh(B(0.012, 0.012, 0.012), mat(0xcccccc, { metalness: 0.8, roughness: 0.3 }), 0.05, 0.3, 0.125, torso);
    mesh(B(0.012, 0.012, 0.012), mat(0xcccccc, { metalness: 0.8, roughness: 0.3 }), 0.05, 0.15, 0.125, torso);
    // poche poitrine + stylo + badge
    mesh(B(0.08, 0.08, 0.01), coatM, -0.1, 0.35, 0.113, torso);
    mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.09, 6), mat(0x1144cc), -0.08, 0.39, 0.118, torso);
    mesh(B(0.06, 0.045, 0.008), mat(0xf26b1d), 0.11, 0.38, 0.118, torso);
    // pans de la blouse (suivent les jambes)
    const flaps = {};
    if (def.coat !== 0x1d3557) {
      flaps.fl = group(0.0, -0.12, 0, torso);
      flap(0.18, 0.205, 0.36, -0.05, 1.45, coatM, flaps.fl, 0.62);
      flaps.fr = group(0.0, -0.12, 0, torso);
      flap(0.18, 0.205, 0.36, -1.4, 1.45, coatM, flaps.fr, 0.62);
      flaps.bk = group(0.0, -0.12, 0, torso);
      flap(0.18, 0.21, 0.4, Math.PI * 0.5 - 0.15, Math.PI + 0.3, coatM, flaps.bk, 0.62);
    } else {
      // bleu de travail : ceinture
      mesh(lathe([[0.18, -0.16], [0.18, -0.1], [0.0, -0.09]], 0.64, 14), mat(0x111111), 0, 0, 0, torso);
    }
    // tête
    const neckG = group(0, 0.6, 0.0, torso);
    limb(0.045, 0.05, 0.09, skinM, neckG, 10).position.y = 0.09;
    const head = group(0, 0.66, 0.01, torso);
    mesh(R(0.19, 0.235, 0.215, 18), skinM, 0, 0.12, 0, head);
    mesh(R(0.14, 0.09, 0.14, 12), skinM, 0, 0.03, 0.03, head); // mâchoire
    mesh(new THREE.ConeGeometry(0.018, 0.05, 6), skinM, 0, 0.1, 0.112, head).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) {
      mesh(R(0.03, 0.05, 0.02, 8), skinM, s * 0.097, 0.11, 0, head);
      mesh(new THREE.SphereGeometry(0.016, 10, 8), mat(0xf4f4f0, { roughness: 0.2 }), s * 0.04, 0.135, 0.092, head);
      mesh(new THREE.SphereGeometry(0.008, 8, 6), mat(0x241810, { roughness: 0.1 }), s * 0.04, 0.135, 0.106, head);
      const brow = mesh(B(0.04, 0.008, 0.01), hairM, s * 0.042, 0.168, 0.1, head);
      brow.rotation.z = s * -0.12;
    }
    mesh(B(0.045, 0.008, 0.01), mat(0x8a4a40), 0, 0.055, 0.104, head);
    // cheveux
    const cap = new THREE.SphereGeometry(0.118, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
    cap.scale(1, 1.05, 1.08);
    mesh(cap, hairM, 0, 0.14, -0.008, head);
    if (def.long) {
      mesh(R(0.2, 0.32, 0.12, 12), hairM, 0, 0.05, -0.07, head);
      mesh(new THREE.CylinderGeometry(0.03, 0.015, 0.22, 8), hairM, 0, -0.04, -0.13, head).rotation.x = 0.3;
    } else {
      for (let i = 0; i < 6; i++) {
        const t = mesh(new THREE.ConeGeometry(0.035, 0.07, 5), hairM, -0.06 + i * 0.025, 0.25, 0.03 + (i % 2) * 0.02, head);
        t.rotation.x = 0.7;
      }
    }
    // lunettes de protection enveloppantes
    const lensG = new THREE.CylinderGeometry(0.112, 0.112, 0.05, 20, 1, true, -1.0, 2.0);
    const lens = mesh(lensG, new THREE.MeshStandardMaterial({ color: 0xcfefff, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.4, side: THREE.DoubleSide }), 0, 0.14, 0.0, head);
    lens.castShadow = false;
    mesh(new THREE.TorusGeometry(0.113, 0.006, 4, 24, 2.0), mat(0x222222), 0, 0.166, 0, head).rotation.set(Math.PI / 2, 0, Math.PI / 2 - 1.0);

    const arms = [];
    for (const s of [-1, 1]) {
      const sh = group(s * 0.2, 0.49, 0, torso);
      mesh(new THREE.SphereGeometry(0.062, 12, 10), coatM, 0, 0, 0, sh);
      limb(0.056, 0.048, 0.29, coatM, sh, 12);
      const el = group(0, -0.29, 0, sh);
      mesh(new THREE.SphereGeometry(0.048, 10, 8), coatM, 0, 0, 0, el);
      limb(0.048, 0.045, 0.24, coatM, el, 12);
      mesh(new THREE.TorusGeometry(0.042, 0.008, 6, 14), coatM, 0, -0.24, 0, el).rotation.x = Math.PI / 2;
      const hand = mesh(R(0.06, 0.1, 0.035, 10), skinM, 0, -0.3, 0, el);
      mesh(R(0.02, 0.05, 0.02, 6), skinM, s * -0.03, -0.29, 0.02, el).rotation.z = s * 0.4;
      arms.push({ sh, el, hand });
    }
    const rig = { root, body, hips, torso, head, legs, arms, flaps, kind: 'student', phase: Math.random() * 6, def, height: 1.75 };
    addAura(rig);
    return rig;
  };

  /* ================= l'Opérateur ================= */
  function twistedDrill(len, w) {
    const g = new THREE.BoxGeometry(w, len, w * 0.35, 1, 48, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + len / 2; // 0..len
      const a = y * 22;
      const taper = y > len * 0.85 ? 1 - (y - len * 0.85) / (len * 0.15) : 1;
      const x = p.getX(i) * taper, z = p.getZ(i) * taper;
      p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a));
    }
    g.computeVertexNormals();
    return g;
  }
  TZ.twistedDrill = twistedDrill;

  TZ.makeOperator = function () {
    const root = new THREE.Group();
    const body = group(0, 0, 0, root);
    const hips = group(0, 1.26, 0, body);
    const clothM = mat(0x24231f, { roughness: 0.95 });
    const coatM = mat(0x3b3a33, { roughness: 0.95, side: THREE.DoubleSide });
    const apronM = mat(0x17110c, { roughness: 0.42, metalness: 0.15, side: THREE.DoubleSide });
    const stainM = mat(0x3d0404, { roughness: 0.2 });
    const metalM = mat(0x7d8288, { roughness: 0.35, metalness: 0.9 });
    const darkM = mat(0x16181a, { roughness: 0.5, metalness: 0.8 });
    const rustM = mat(0x5a2f18, { roughness: 0.9, metalness: 0.4 });
    const skinM = mat(0x6f7264, { roughness: 0.65 });
    const maskM = mat(0x121510, { roughness: 0.4, metalness: 0.55 });
    const glowM = new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1400, emissiveIntensity: 4 });

    mesh(lathe([[0.0, -0.12], [0.18, -0.1], [0.2, 0.0], [0.19, 0.1], [0.0, 0.12]], 0.7, 14), clothM, 0, -0.02, 0, hips);
    const legs = [];
    for (const s of [-1, 1]) {
      const hip = group(s * 0.12, -0.08, 0, hips);
      limb(0.09, 0.07, 0.62, clothM, hip, 10);
      const knee = group(0, -0.62, 0, hip);
      mesh(new THREE.SphereGeometry(0.07, 10, 8), clothM, 0, 0, 0, knee);
      mesh(B(0.12, 0.14, 0.04), rustM, 0, 0, 0.07, knee); // genouillère
      limb(0.07, 0.06, 0.56, clothM, knee, 10);
      mesh(R(0.17, 0.15, 0.36, 12), darkM, 0, -0.56, 0.06, knee);
      mesh(B(0.16, 0.03, 0.34), mat(0x0a0a0a), 0, -0.625, 0.06, knee);
      legs.push({ hip, knee });
    }
    // blouse en lambeaux qui pend des hanches
    const tails = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.25 && Math.cos(a) > 0) continue; // ouverte devant
      const t = group(Math.sin(a) * 0.19, 0.02, Math.cos(a) * 0.13, hips);
      const len = 0.55 + Math.random() * 0.5;
      const strip = limb(0.065, 0.035, len, coatM, t, 4);
      strip.scale.z = 0.25;
      t.rotation.y = a;
      tails.push(t);
    }
    // tablier de cuir (partie basse, suit le bassin)
    const apronLow = group(0, 0.05, 0.02, hips);
    flap(0.2, 0.25, 0.95, -0.85, 1.7, apronM, apronLow, 0.75);
    for (let i = 0; i < 6; i++) {
      const st = mesh(R(0.06 + Math.random() * 0.1, 0.1 + Math.random() * 0.25, 0.01), stainM, (Math.random() - 0.5) * 0.28, -0.2 - Math.random() * 0.6, 0.18, apronLow);
      st.userData.noAura = true;
    }

    const torso = group(0, 0.06, 0, hips);
    torso.rotation.x = 0.4; // voûté
    mesh(lathe([[0.17, -0.06], [0.18, 0.1], [0.24, 0.35], [0.27, 0.55], [0.26, 0.66], [0.18, 0.75], [0.08, 0.8], [0.0, 0.81]], 0.66, 18), coatM, 0, 0, 0, torso);
    // bavette du tablier + bretelles
    const bib = mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.55, 8, 1, true, -0.7, 1.4), apronM, 0, 0.3, 0.0, torso);
    bib.scale.z = 0.72;
    mesh(R(0.12, 0.18, 0.01), stainM, 0.05, 0.25, 0.155, torso).userData.noAura = true;
    for (const s of [-1, 1]) {
      const st = mesh(B(0.035, 0.42, 0.02), apronM, s * 0.12, 0.64, 0.05, torso);
      st.rotation.set(-0.5, 0, s * 0.25);
    }
    // chaînes
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const l = mesh(new THREE.TorusGeometry(0.028, 0.008, 5, 8), metalM, Math.sin(a) * 0.24, 0.2 + Math.sin(a * 2) * 0.03 + a * 0.02, Math.cos(a) * 0.17, torso);
      l.rotation.set(k % 2 ? Math.PI / 2 : 0, a, 0);
    }
    // colonne d'écrous qui perce la blouse
    for (let k = 0; k < 7; k++) {
      const n = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 6), rustM, 0, 0.08 + k * 0.1, -0.17 - Math.sin(k / 6 * Math.PI) * 0.03, torso);
      n.rotation.x = Math.PI / 2;
    }
    // réservoir d'huile de coupe dans le dos + tuyaux vers le masque
    const tank = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 14), rustM, 0.13, 0.45, -0.23, torso);
    tank.rotation.z = 0.12;
    mesh(new THREE.SphereGeometry(0.1, 12, 8), rustM, 0.16, 0.71, -0.23, torso);
    mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8), metalM, 0.16, 0.82, -0.23, torso);
    for (const o of [0, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.16 - o * 0.3, 0.8, -0.23), new THREE.Vector3(0.22 - o * 0.4, 0.98, -0.12), new THREE.Vector3(0.12 - o * 0.24, 1.08, 0.05), new THREE.Vector3(0.07 - o * 0.14, 1.0, 0.16)
      ]);
      mesh(new THREE.TubeGeometry(curve, 16, 0.022, 6, false), mat(0x111111, { roughness: 0.5 }), 0, 0, 0, torso);
    }
    const steamPt = group(0.16, 0.85, -0.23, torso);

    // cou étiré
    const neckP = group(0, 0.78, 0.03, torso);
    neckP.rotation.x = -0.45;
    limb(0.05, 0.06, 0.22, skinM, neckP, 8).rotation.x = Math.PI;
    for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(0.058, 0.006, 4, 12), darkM, 0, 0.05 + i * 0.06, 0, neckP).rotation.x = Math.PI / 2;
    const head = group(0, 0.25, 0.03, neckP);
    head.scale.setScalar(1.22);
    // casque de soudeur
    const shell = new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62);
    shell.scale(1, 1.1, 1.18);
    mesh(shell, maskM, 0, 0.04, -0.01, head);
    const face = mesh(new THREE.CylinderGeometry(0.165, 0.15, 0.32, 16, 1, true, -1.05, 2.1), maskM, 0, 0.02, 0.0, head);
    face.scale.z = 1.25;
    mesh(B(0.17, 0.075, 0.03), mat(0x050505), 0, 0.06, 0.19, head);
    const visor = mesh(B(0.15, 0.045, 0.012), glowM, 0, 0.06, 0.205, head);
    visor.userData.noAura = true;
    // fêlures
    for (let i = 0; i < 3; i++) mesh(B(0.004, 0.06, 0.006), mat(0x000000), -0.04 + i * 0.04, 0.06, 0.212, head).rotation.z = 0.5 - i * 0.6;
    // rivets & articulation du masque
    for (const s of [-1, 1]) {
      mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12), metalM, s * 0.175, 0.06, 0.02, head).rotation.z = Math.PI / 2;
      for (let i = 0; i < 3; i++) mesh(new THREE.SphereGeometry(0.009, 6, 4), metalM, s * 0.12, -0.04 + i * 0.07, 0.17, head);
    }
    // mâchoire mécanique sous le masque
    const jaw = group(0, -0.14, 0.08, head);
    mesh(R(0.17, 0.07, 0.16, 10), skinM, 0, 0.0, 0.0, jaw);
    for (let i = 0; i < 9; i++) {
      const tooth = mesh(new THREE.ConeGeometry(0.009, 0.05, 4), mat(0xb5ab90, { roughness: 0.3, metalness: 0.6 }), -0.06 + i * 0.015, 0.035, 0.065 - Math.abs(i - 4) * 0.004, jaw);
      tooth.userData.noAura = true;
    }
    mesh(R(0.12, 0.05, 0.08), stainM, 0, -0.03, 0.04, jaw).userData.noAura = true;
    // copeaux plantés dans le crâne
    for (let i = 0; i < 11; i++) {
      const sp = mesh(new THREE.ConeGeometry(0.01, 0.12 + Math.random() * 0.14, 4), metalM, (Math.random() - 0.5) * 0.24, 0.12 + Math.random() * 0.1, -0.06 - Math.random() * 0.1, head);
      sp.rotation.set(-0.9 - Math.random() * 0.8, Math.random(), (Math.random() - 0.5) * 1.3);
    }

    const arms = [];
    // bras gauche : main griffue + clé de mandrin géante
    {
      const sh = group(-0.29, 0.62, 0, torso);
      mesh(new THREE.SphereGeometry(0.08, 10, 8), coatM, 0, 0, 0, sh);
      limb(0.07, 0.05, 0.48, coatM, sh, 10);
      const el = group(0, -0.48, 0, sh);
      limb(0.045, 0.035, 0.46, skinM, el, 8);
      for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(0.045, 0.012, 5, 10), clothM, 0, -0.06 - i * 0.12, 0, el).rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.4; // bandages
      const hand = group(0, -0.48, 0, el);
      mesh(R(0.085, 0.11, 0.05), skinM, 0, 0, 0, hand);
      for (let i = 0; i < 4; i++) {
        const f = group(-0.035 + i * 0.024, -0.05, 0.015, hand);
        limb(0.01, 0.003, 0.2, mat(0x45473f), f, 5).rotation.x = 0.35;
      }
      const key = group(0, -0.05, 0.03, hand);
      limb(0.022, 0.022, 0.9, metalM, key, 8);
      const tbar = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8), metalM, 0, 0.0, 0, key);
      tbar.rotation.z = Math.PI / 2;
      mesh(B(0.055, 0.08, 0.055), darkM, 0, -0.91, 0, key);
      mesh(R(0.04, 0.2, 0.04), stainM, 0, -0.75, 0, key).userData.noAura = true;
      key.rotation.x = 0.4;
      arms.push({ sh, el, hand });
    }
    // bras droit : avant-bras = moteur + mandrin + foret hélicoïdal
    let drill, chuck;
    {
      const sh = group(0.29, 0.62, 0, torso);
      mesh(new THREE.SphereGeometry(0.085, 10, 8), coatM, 0, 0, 0, sh);
      limb(0.075, 0.06, 0.46, coatM, sh, 10);
      const el = group(0, -0.46, 0, sh);
      limb(0.085, 0.075, 0.3, darkM, el, 12);
      mesh(B(0.13, 0.15, 0.15), rustM, 0, -0.12, -0.05, el);
      for (let i = 0; i < 4; i++) mesh(B(0.15, 0.012, 0.16), darkM, 0, -0.05 - i * 0.04, -0.05, el);
      // câbles plantés dans la chair
      const cab = new THREE.CatmullRomCurve3([new THREE.Vector3(0.05, 0.05, -0.05), new THREE.Vector3(0.1, -0.05, -0.12), new THREE.Vector3(0.06, -0.2, -0.1)]);
      mesh(new THREE.TubeGeometry(cab, 8, 0.012, 5, false), mat(0x111111), 0, 0, 0, el);
      chuck = group(0, -0.35, 0, el);
      mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.1, 20), metalM, 0, 0, 0, chuck);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const jw = mesh(B(0.04, 0.07, 0.05), darkM, Math.cos(a) * 0.07, -0.06, Math.sin(a) * 0.07, chuck);
        jw.rotation.y = -a;
      }
      drill = group(0, -0.08, 0, chuck);
      const dm = mesh(twistedDrill(0.85, 0.06), mat(0x9aa0a8, { roughness: 0.22, metalness: 1 }), 0, 0, 0, drill);
      dm.rotation.x = Math.PI;
      mesh(R(0.05, 0.25, 0.05), stainM, 0, -0.5, 0, drill).userData.noAura = true;
      arms.push({ sh, el, hand: chuck });
    }
    const rig = { root, body, hips, torso, head, neck: neckP, jaw, legs, arms, tails, drill, chuck, steamPt, visor, apronLow, kind: 'killer', phase: 0, height: 2.45, twitch: 0 };
    addAura(rig);
    return rig;
  };


  /* ================= animation procédurale ================= */
  const lerpA = (o, k, v, dt, s) => { o[k] = TZ.damp(o[k], v, s || 14, dt); };

  TZ.animateRig = function (rig, dt, p) {
    const st = p.state || 'idle';
    const spd = p.speed || 0;
    const K = rig.kind === 'killer';
    const legLen = K ? 1.0 : 0.86;
    rig.phase += dt * spd * (K ? 2.6 : 3.4) / legLen;
    const ph = rig.phase;
    const moving = spd > 0.2;
    const amp = TZ.clamp(spd / (K ? 4.6 : 4), 0, 1.15) * (p.crouch ? 0.6 : 1);

    // défaut
    let bodyRX = 0, bodyY = 0, hipsY = K ? 1.26 : 0.95, torsoRX = K ? 0.52 : 0.05, torsoRZ = 0;
    let legA = [0, 0], kneeA = [0, 0];
    let shX = [0, 0], shZ = [K ? 0.12 : 0.1, K ? -0.12 : -0.1], elX = [-0.15, -0.15];
    let headX = 0, headY = 0, headZ = 0;

    if (moving && (st === 'idle' || st === 'move' || st === 'carry')) {
      const s = Math.sin(ph), c = Math.cos(ph);
      legA = [s * 0.75 * amp, -s * 0.75 * amp];
      kneeA = [Math.max(0, -c) * 1.1 * amp + 0.05, Math.max(0, c) * 1.1 * amp + 0.05];
      shX = [-s * 0.6 * amp, s * 0.6 * amp];
      elX = [-0.3 - amp * 0.5, -0.3 - amp * 0.5];
      hipsY += Math.abs(c) * 0.05 * amp - 0.02 * amp;
      torsoRX += 0.15 * amp;
      if (K) { torsoRZ = Math.sin(ph) * 0.12; headZ = -Math.sin(ph) * 0.15; }
    }
    if (p.crouch && (st === 'idle' || st === 'move')) {
      hipsY = 0.62;
      legA = legA.map((a) => a - 1.1);
      kneeA = kneeA.map((a) => a + 1.6);
      torsoRX += 0.45;
      headX = -0.35;
    }
    if (p.injured && !K) { torsoRZ += 0.12; shX[0] -= 0.4; elX[0] = -1.4; }

    switch (st) {
      case 'work':
        torsoRX = 0.35; shX = [-1.1 + Math.sin(p.t * 9) * 0.15, -1.0 + Math.cos(p.t * 8) * 0.15]; elX = [-0.7, -0.8];
        if (p.crouch) { hipsY = 0.62; legA = [-1.1, -1.1]; kneeA = [1.6, 1.6]; }
        headX = 0.3;
        break;
      case 'heal':
        hipsY = 0.5; legA = [-1.3, -0.3]; kneeA = [2.1, 1.7]; torsoRX = 0.4;
        shX = [-1.0 + Math.sin(p.t * 6) * 0.1, -1.0 - Math.sin(p.t * 6) * 0.1]; elX = [-0.6, -0.6];
        break;
      case 'down': {
        bodyRX = Math.PI / 2 - 0.12; hipsY = 0.18; bodyY = 0.14;
        const s = Math.sin(ph * 0.6);
        shX = [-2.6 + s * 0.5, -2.6 - s * 0.5]; elX = [-0.3, -0.3]; shZ = [0.25, -0.25];
        legA = [0.1 + s * 0.15, 0.1 - s * 0.15]; kneeA = [0.3, 0.3];
        headX = -0.9;
        break;
      }
      case 'carried': {
        bodyRX = 0; hipsY = 0.95;
        legA = [-0.4 + Math.sin(p.t * 10) * (p.wiggle ? 0.5 : 0.1), -0.2 - Math.sin(p.t * 10) * (p.wiggle ? 0.5 : 0.1)];
        kneeA = [0.8, 0.6];
        shX = [0.6 + Math.sin(p.t * 7) * 0.3, 0.5 - Math.sin(p.t * 7) * 0.3]; elX = [-0.3, -0.3];
        headX = 0.6;
        break;
      }
      case 'clamped':
        shX = [-2.6 + Math.sin(p.t * 11) * 0.3, -2.5 + Math.cos(p.t * 9) * 0.3]; shZ = [0.4, -0.4]; elX = [-0.6, -0.6];
        torsoRX = -0.15 + Math.sin(p.t * 13) * 0.05; torsoRZ = Math.sin(p.t * 7) * 0.12;
        headX = -0.5 + Math.sin(p.t * 5) * 0.2; headY = Math.sin(p.t * 3) * 0.5;
        legA = [Math.sin(p.t * 8) * 0.2, -Math.sin(p.t * 8) * 0.2]; kneeA = [0.2, 0.2];
        break;
      case 'vault':
        legA = [-1.3, -0.4]; kneeA = [1.5, 0.6]; torsoRX = 0.6; shX = [-1.6, -0.6]; elX = [-0.2, -0.4];
        break;
      case 'hide':
        break;
      case 'attack': {
        // estoc du foret
        const a = p.attackT; // 0..1
        const thrust = a < 0.35 ? a / 0.35 : 1 - (a - 0.35) / 0.65;
        shX[1] = -0.6 - thrust * 1.1; elX[1] = -0.2 + thrust * 0.15; shZ[1] = -0.1;
        torsoRX += thrust * 0.3;
        break;
      }
      case 'charge':
        shX[1] = -1.55; elX[1] = 0.0; shZ[1] = -0.05; torsoRX = 0.75; headX = -0.4;
        break;
      case 'stun':
        torsoRX = -0.2; shX = [-0.3, -0.3]; elX = [-2.0, -2.0]; headX = 0.6; headY = Math.sin(p.t * 4) * 0.4;
        break;
      case 'kick':
        legA[1] = -1.2 + Math.sin(p.t * 9) * 0.4; kneeA[1] = 0.3; torsoRX = 0.1;
        break;
      case 'throw':
        shX[0] = -2.0; elX[0] = -0.3; torsoRX += 0.2; shZ[0] = 0.5;
        break;
    }
    if (st === 'carry' && K) { shX[0] = -2.7; shZ[0] = 0.5; elX[0] = -1.8; }

    const sp = 16;
    lerpA(rig.body.rotation, 'x', bodyRX, dt, 8);
    lerpA(rig.hips.position, 'y', hipsY, dt, sp);
    lerpA(rig.torso.rotation, 'x', torsoRX, dt, sp);
    lerpA(rig.torso.rotation, 'z', torsoRZ, dt, sp);
    for (let i = 0; i < 2; i++) {
      lerpA(rig.legs[i].hip.rotation, 'x', legA[i], dt, sp);
      lerpA(rig.legs[i].knee.rotation, 'x', kneeA[i], dt, sp);
      lerpA(rig.arms[i].sh.rotation, 'x', shX[i], dt, sp);
      lerpA(rig.arms[i].sh.rotation, 'z', shZ[i], dt, sp);
      lerpA(rig.arms[i].el.rotation, 'x', elX[i], dt, sp);
    }

    if (K) {
      // tics nerveux de la tête
      rig.twitch -= dt;
      if (rig.twitch <= 0) {
        rig.twitch = 0.6 + Math.random() * 2.5;
        rig.twY = (Math.random() - 0.5) * 1.2;
        rig.twZ = (Math.random() - 0.5) * 0.9;
        rig.twT = 0.18;
      }
      if (rig.twT > 0) { rig.twT -= dt; headY += rig.twY; headZ += rig.twZ; }
      rig.head.rotation.x = TZ.damp(rig.head.rotation.x, headX, rig.twT > 0 ? 40 : 10, dt);
      rig.head.rotation.y = TZ.damp(rig.head.rotation.y, headY, rig.twT > 0 ? 40 : 10, dt);
      rig.head.rotation.z = TZ.damp(rig.head.rotation.z, headZ, rig.twT > 0 ? 40 : 10, dt);
      rig.jaw.rotation.x = 0.15 + Math.max(0, Math.sin(p.t * 1.7)) * 0.25 + (st === 'attack' ? 0.4 : 0);
      rig.drillSpin = (rig.drillSpin || 0) + dt * (p.drillRate || 2);
      rig.drill.rotation.y = rig.drillSpin;
      rig.chuck.rotation.y = rig.drillSpin;
      for (let i = 0; i < rig.tails.length; i++) {
        rig.tails[i].rotation.x = 0.15 + Math.sin(p.t * 3 + i) * 0.08 + amp * 0.5;
      }
      rig.visor.material.emissiveIntensity = 2.6 + Math.sin(p.t * 9) * 0.5 + (Math.random() < 0.03 ? -2 : 0);
    } else {
      rig.head.rotation.x = TZ.damp(rig.head.rotation.x, headX, 10, dt);
      rig.head.rotation.y = TZ.damp(rig.head.rotation.y, headY + (p.look || 0), 6, dt);
    }
    rig.body.position.y = TZ.damp(rig.body.position.y, bodyY, 8, dt);
    // pans de blouse / tablier
    if (rig.flaps && rig.flaps.fl) {
      const a0 = rig.legs[0].hip.rotation.x, a1 = rig.legs[1].hip.rotation.x;
      rig.flaps.fl.rotation.x = Math.min(0, a1) * 0.8;
      rig.flaps.fr.rotation.x = Math.min(0, a0) * 0.8;
      rig.flaps.bk.rotation.x = Math.max(0, Math.max(a0, a1)) * 0.6 + (st === 'down' ? 0 : 0);
    }
    if (rig.apronLow) rig.apronLow.rotation.x = Math.min(0, Math.min(rig.legs[0].hip.rotation.x, rig.legs[1].hip.rotation.x)) * 0.6 - 0.05;
    // respiration
    rig.torso.scale.y = 1 + Math.sin(p.t * (K ? 1.3 : 2.2)) * 0.012;
  };
})();
