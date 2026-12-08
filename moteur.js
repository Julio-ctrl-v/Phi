/* Repris du logiciel « Calcul déphasage et inertie » (V3), validé sur les exemples de l'annexe D de la NF EN ISO 13786. */
/*
 * Moteur de calcul — caractéristiques thermiques dynamiques d'une paroi
 * Méthode des matrices de transfert de la NF EN ISO 13786:2017
 * (couches planes et homogènes, conditions aux limites sinusoïdales).
 *
 * Références des articles (édition 2017) :
 *   §7.3  matrice de transfert d'une couche homogène
 *   §7.4  matrice d'une lame d'air (résistance seule, capacité négligée)
 *   §7.5  matrice du composant, couches limites (résistances superficielles)
 *   §8.2.1 admittances thermiques et décalages temporels
 *   §8.2.3 capacités thermiques surfaciques
 *   §8.2.4 coefficient de transmission thermique périodique, facteur d'amortissement
 * Résistances superficielles et lames d'air non ventilées : NF EN ISO 6946:2017.
 *
 * Convention de la norme : la couche 1 est la couche la plus à l'intérieur ;
 * Z = Zs2 · ZN · … · Z2 · Z1 · Zs1   (s1 = face intérieure, s2 = face extérieure).
 */
(function (racine, fabrique) {
  if (typeof module === 'object' && module.exports) module.exports = fabrique();
  else racine.Moteur = fabrique();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- Nombres complexes ----------
  const cx = (re, im = 0) => ({ re, im });
  const cadd = (a, b) => cx(a.re + b.re, a.im + b.im);
  const csub = (a, b) => cx(a.re - b.re, a.im - b.im);
  const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  const cdiv = (a, b) => {
    const d = b.re * b.re + b.im * b.im;
    return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  };
  const cneg = (a) => cx(-a.re, -a.im);
  const cabs = (a) => Math.hypot(a.re, a.im);
  const carg = (a) => Math.atan2(a.im, a.re); // ]-π, π]
  const UN = cx(1, 0);
  const DEUX_PI = 2 * Math.PI;

  // ---------- Matrices 2×2 complexes ----------
  const mmul = (A, B) => [
    [cadd(cmul(A[0][0], B[0][0]), cmul(A[0][1], B[1][0])), cadd(cmul(A[0][0], B[0][1]), cmul(A[0][1], B[1][1]))],
    [cadd(cmul(A[1][0], B[0][0]), cmul(A[1][1], B[1][0])), cadd(cmul(A[1][0], B[0][1]), cmul(A[1][1], B[1][1]))],
  ];
  const IDENTITE = [[UN, cx(0)], [cx(0), UN]];

  /** Matrice d'une résistance pure (couche limite ou lame d'air) : [[1, -R], [0, 1]] */
  const matriceResistance = (R) => [[UN, cx(-R)], [cx(0), UN]];

  /** Matrice d'une couche homogène (§7.3). e en m, T en s. */
  function matriceCouche(e, lambda, rho, c, T) {
    const delta = Math.sqrt((lambda * T) / (Math.PI * rho * c)); // profondeur de pénétration périodique
    const xi = e / delta;
    const ch = Math.cosh(xi), sh = Math.sinh(xi), co = Math.cos(xi), si = Math.sin(xi);
    const Z11 = cx(ch * co, sh * si);
    const k12 = -delta / (2 * lambda);
    const Z12 = cx(k12 * (sh * co + ch * si), k12 * (ch * si - sh * co));
    const k21 = -lambda / delta;
    const Z21 = cx(k21 * (sh * co - ch * si), k21 * (sh * co + ch * si));
    return { delta, xi, ch, sh, co, si, k12, k21, Z: [[Z11, Z12], [Z21, Z11]] };
  }

  // Argument ramené dans [0, 2π[ (admittances, §8.2.1)
  const argAdmittance = (z) => { let a = carg(z); if (a < 0) a += DEUX_PI; return a; };
  // Argument ramené dans ]-2π, 0] (coefficient de transmission périodique, §8.2.4)
  const argTransmission = (z) => { let a = carg(z); if (a > 0) a -= DEUX_PI; return a; };

  // ---------- Résistances superficielles (ISO 6946:2017) ----------
  const RSI = { horizontal: 0.13, ascendant: 0.10, descendant: 0.17 };
  const RSE = 0.04;

  // Lames d'air non ventilées, surfaces à forte émissivité (ISO 6946:2017, tableau 8)
  // épaisseur en mm -> R en m²·K/W ; interpolation linéaire entre les valeurs.
  const TABLE_LAME_AIR = {
    ep: [0, 5, 7, 10, 15, 25, 50, 100, 300],
    ascendant: [0, 0.11, 0.13, 0.15, 0.16, 0.16, 0.16, 0.16, 0.16],
    horizontal: [0, 0.11, 0.13, 0.15, 0.17, 0.18, 0.18, 0.18, 0.18],
    descendant: [0, 0.11, 0.13, 0.15, 0.17, 0.19, 0.21, 0.22, 0.23],
  };
  function resistanceLameAir(epMm, sens) {
    const t = TABLE_LAME_AIR, v = t[sens] || t.horizontal;
    if (!(epMm > 0)) return 0;
    if (epMm >= 300) return v[v.length - 1];
    for (let i = 1; i < t.ep.length; i++) {
      if (epMm <= t.ep[i]) {
        const k = (epMm - t.ep[i - 1]) / (t.ep[i] - t.ep[i - 1]);
        return v[i - 1] + k * (v[i] - v[i - 1]);
      }
    }
    return v[v.length - 1];
  }

  /** Décrit un nombre complexe : module, argument (degrés), décalage temporel (h) dans [-T/2, T/2]. */
  function decrire(z, periodeH) {
    const a = carg(z);
    return { module: cabs(z), argDeg: (a * 180) / Math.PI, decalageH: (periodeH * a) / DEUX_PI };
  }

  /**
   * Calcule les caractéristiques d'une paroi.
   * @param {object} p
   *   p.couches : tableau de la couche INTÉRIEURE (couche 1) vers la couche EXTÉRIEURE.
   *     { type: 'materiau', e (m), lambda (W/m.K), rho (kg/m3), c (J/kg.K) }
   *     { type: 'lame', R (m2.K/W) }        lame d'air ou couche sans masse
   *   p.Rsi, p.Rse : résistances superficielles (m2.K/W)
   *   p.periodeH  : période des variations (h), 24 par défaut
   */
  function calculer(p) {
    const periodeH = p.periodeH > 0 ? p.periodeH : 24;
    const T = periodeH * 3600;
    const Rsi = p.Rsi, Rse = p.Rse;
    const avertissements = [];
    if (!Array.isArray(p.couches) || p.couches.length === 0) {
      return { erreur: 'Ajoutez au moins une couche.' };
    }

    // Z : couches seules ; P : produit cumulé en partant de la couche limite intérieure
    // (Zs1, puis Z1·Zs1, Z2·Z1·Zs1…), conservé pas à pas pour l'explication du calcul.
    const Zsi = matriceResistance(Rsi), Zse = matriceResistance(Rse);
    let Z = IDENTITE, P = Zsi;
    const etapesCouches = [], produits = [Zsi];
    let sommeR = 0, epaisseur = 0, masse = 0, capaStat = 0, sommeXi = 0;
    const couches = p.couches.map((k, i) => {
      if (k.type === 'lame') {
        if (!(k.R >= 0)) throw new Error(`Couche ${i + 1} : résistance invalide.`);
        const Zl = matriceResistance(k.R);
        Z = mmul(Zl, Z);
        P = mmul(Zl, P);
        etapesCouches.push({ Z: Zl });
        produits.push(P);
        sommeR += k.R;
        epaisseur += k.e > 0 ? k.e : 0;
        return { ...k, R: k.R };
      }
      const { e, lambda, rho, c } = k;
      if (!(e > 0 && lambda > 0 && rho > 0 && c > 0)) throw new Error(`Couche ${i + 1} : valeurs manquantes ou nulles.`);
      const m = matriceCouche(e, lambda, rho, c, T);
      sommeXi += m.xi;
      Z = mmul(m.Z, Z);
      P = mmul(m.Z, P);
      etapesCouches.push(m);
      produits.push(P);
      const R = e / lambda;
      sommeR += R; epaisseur += e; masse += rho * e; capaStat += rho * c * e;
      return {
        ...k, R, delta: m.delta, xi: m.xi,
        diffusivite: lambda / (rho * c),            // m²/s
        effusivite: Math.sqrt(lambda * rho * c),     // J/(m².K.s^½)
        masse: rho * e,                              // kg/m²
        capacite: rho * c * e,                       // J/(m².K)
      };
    });

    if (sommeXi > 600) {
      return { erreur: "Paroi trop épaisse pour cette période : l'onde thermique ne la traverse pas (calcul hors limites numériques). Augmentez la période ou réduisez l'épaisseur." };
    }

    // Composant d'ambiance à ambiance : Zee = Zs2 · ZN · … · Z1 · Zs1 (§7.5)
    const Zee = mmul(Zse, P);
    const [[Z11, Z12], [Z21, Z22]] = Zee;

    const Rtot = Rsi + sommeR + Rse;
    const U = 1 / Rtot;

    // Admittances et transmission périodique (§8.2.1, §8.2.4)
    const Y11 = cneg(cdiv(Z11, Z12));
    const Y22 = cneg(cdiv(Z22, Z12));
    const Y12 = cneg(cdiv(UN, Z12));
    const kT = T / DEUX_PI;
    const adm = (Y) => ({ module: cabs(Y), decalageH: (periodeH * argAdmittance(Y)) / DEUX_PI });
    const decalageY12 = (periodeH * argTransmission(Y12)) / DEUX_PI; // ≤ 0 (retard)
    const f = cabs(Y12) / U;

    // Capacités thermiques surfaciques (§8.2.3), avec et sans couches limites
    const kappa = (Zm) => ({
      k1: kT * cabs(cdiv(csub(Zm[0][0], UN), Zm[0][1])),
      k2: kT * cabs(cdiv(csub(Zm[1][1], UN), Zm[0][1])),
    });
    const avecRs = kappa(Zee);
    const sansRs = kappa(Z);

    const dephasage = -decalageY12;
    if (f >= 1) avertissements.push("Facteur d'amortissement ≥ 1 : vérifiez les données saisies.");

    return {
      periodeH, T, Rsi, Rse,
      couches,
      epaisseur, masse, capaciteStatique: capaStat,
      sommeR, Rtot, U,
      Y11: adm(Y11), Y22: adm(Y22),
      Y12: { module: cabs(Y12), decalageH: decalageY12 },
      dephasage, f,
      kappa1: avecRs.k1, kappa2: avecRs.k2,
      kappa1SansRs: sansRs.k1, kappa2SansRs: sansRs.k2,
      matrice: {
        Z11: decrire(Z11, periodeH), Z12: decrire(Z12, periodeH),
        Z21: decrire(Z21, periodeH), Z22: decrire(Z22, periodeH),
      },
      avertissements,
      // Valeurs intermédiaires (nombres complexes {re, im}) pour le calcul pas à pas
      etapes: {
        Zsi, Zse, couches: etapesCouches, produits, Zee,
        Y11, Y22, Y12, kT,
        argY12: argTransmission(Y12), argY11: argAdmittance(Y11), argY22: argAdmittance(Y22),
        num1: csub(Z11, UN), num2: csub(Z22, UN),
        det: csub(cmul(Z11, Z22), cmul(Z12, Z21)),
      },
    };
  }

  return { calculer, resistanceLameAir, RSI, RSE, matriceCouche, TABLE_LAME_AIR };
});
