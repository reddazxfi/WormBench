/* ==========================================================================
   WormBench Mods Interactive 50 Hz Canvas Showcase (ES5, Win7-safe)
   Renders an inverted-trapezium WA Jungle terrain platform (using real WA
   rock texture + ApplyGrassFringe grass edges) with 4 interactive presets:
     1. Saw (z-plane behind terrain, 2 non-electric variations)
     2. Portal Gun (center wall + orange/blue portals, multi-glow alpha blend,
        authentic portal_velocity rules, 3 variations)
     3. Helicopter (flies/hovers around island, then dashes away with airflow
        streamlines, 2 variations)
     4. Keeper Bee (kidnaps walking worm upward OR explodes with WA elipse50,
        circle50 & comic POW/BAM! launching worm sideways, 2 variations)
   Uses authentic WA worm sprite sheets with 2x Fast Walk wwalk inchworm
   stepping and wfly1/wfly2/wfly3 32-angle directional track animation.
   ========================================================================== */

(function () {
  'use strict';

  var canvas = document.getElementById('showcase-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var W = 720;
  var H = 350;
  canvas.width = W;
  canvas.height = H;

  var JUNGLE_BASE = 'assets/jungle/';
  var SHOW_BASE = 'assets/showcase/';

  var ASSETS = [
    { key: 'tex', src: JUNGLE_BASE + 'text.png' },
    { key: 'grass', src: JUNGLE_BASE + 'grass.png' },
    { key: 'sawsheet', src: SHOW_BASE + 'sawsheet.png' },
    { key: 'portal_orange', src: SHOW_BASE + 'portal_orange.png' },
    { key: 'portal_blue', src: SHOW_BASE + 'portal_blue.png' },
    { key: 'lightning_glow', src: SHOW_BASE + 'lightning_glow.png' },
    { key: 'heli_flying', src: SHOW_BASE + 'heli_flying.png' },
    { key: 'bee_flight', src: SHOW_BASE + 'bee_flight.png' },
    { key: 'circle50', src: SHOW_BASE + 'circle50.png' },
    { key: 'elipse50', src: SHOW_BASE + 'elipse50.png' },
    { key: 'expow', src: SHOW_BASE + 'expow.png' },
    { key: 'wwalk', src: SHOW_BASE + 'wwalk.png' },
    { key: 'wjump', src: SHOW_BASE + 'wjump.png' },
    { key: 'wflyup', src: SHOW_BASE + 'wflyup.png' },
    { key: 'wflylnk', src: SHOW_BASE + 'wflylnk.png' },
    { key: 'wflydn', src: SHOW_BASE + 'wflydn.png' },
    { key: 'wfly1', src: SHOW_BASE + 'wfly1.png' },
    { key: 'wfly2', src: SHOW_BASE + 'wfly2.png' },
    { key: 'wfly3', src: SHOW_BASE + 'wfly3.png' }
  ];

  var MOD_ORDER = ['saw', 'portal', 'heli', 'bee'];

  var imgs = {};
  var glowCanvases = {
    orange: [],
    blue: []
  };
  var loaded = 0;
  var ready = false;

  /* ---- Platform geometry (inverted trapezium island in WA pixels) ---- */
  var PLAT_Y = 236;          // Top flat grass surface Y
  var PLAT_LEFT = 86;        // Top-left edge X
  var PLAT_RIGHT = 634;      // Top-right edge X
  var PLAT_BOT_Y = 318;      // Bottom rock keel Y
  var PLAT_BOT_LEFT = 186;   // Bottom-left trapezium inset X
  var PLAT_BOT_RIGHT = 534;  // Bottom-right trapezium inset X
  var CENTER_X = 360;

  /* Center wall geometry for Portal preset */
  var WALL_HALF_W = 24;
  var WALL_TOP_Y = 86;

  /* Authentic WA wwalk step ease (from wormhead worm_draw.cc WALK_EASE / 65536) */
  var WALK_EASE = [0.5, 1.0, 1.5, 2.0, 3.5, 5.25, 6.75, 8.0, 8.25, 8.5, 8.75, 9.0, 9.0, 9.0, 9.0];
  var WALK_PHASE_STEP = 7864; // 2x Fast Walk (2 * 3932 per 50 Hz tick)
  var WORM_FEET_OFFSET = 12;  // In 60x60 cells, bottom pixel is y=42 -> 12px below cell center 30
  var GRAVITY = 0.24;         // Classic WA 50 Hz gravity (px/tick^2)

  var terrainBaseCanvas = null;
  var terrainPortalCanvas = null;

  /* ---- Luminance-to-alpha tinted glow baker (prevents black squares on transparent canvas!) ---- */
  function bakeTintedGlow(srcImg, r, g, b) {
    var gw = srcImg.width;
    var gh = srcImg.height;
    var c = document.createElement('canvas');
    c.width = gw;
    c.height = gh;
    var gctx = c.getContext('2d');
    gctx.drawImage(srcImg, 0, 0);
    var id = gctx.getImageData(0, 0, gw, gh);
    var d = id.data;
    var i, lum;
    for (i = 0; i < d.length; i += 4) {
      lum = d[i];
      if (d[i + 1] > lum) lum = d[i + 1];
      if (d[i + 2] > lum) lum = d[i + 2];
      // Boost soft radial falloff slightly while guaranteeing pure black (0,0,0) -> alpha 0
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = lum;
    }
    gctx.putImageData(id, 0, 0);
    return c;
  }

  function bakeAllGlows() {
    var src = imgs.lightning_glow;
    if (!src) return;
    // Matches portal_effects.lua palette(colour, shift):
    // Orange: {255, 255-shift, 0} -> {255, 80-shift, 0}
    // Blue:   {0, 120-shift, 255} -> {0, 80-shift, 255}
    glowCanvases.orange = [
      bakeTintedGlow(src, 255, 235, 90),
      bakeTintedGlow(src, 255, 195, 20),
      bakeTintedGlow(src, 255, 130, 10),
      bakeTintedGlow(src, 255, 75, 0)
    ];
    glowCanvases.blue = [
      bakeTintedGlow(src, 130, 215, 255),
      bakeTintedGlow(src, 40, 155, 255),
      bakeTintedGlow(src, 10, 110, 255),
      bakeTintedGlow(src, 0, 72, 255)
    ];
  }

  /* ---- Grass analysis & WA terrain baker (matches scene.js ApplyGrassFringe) ---- */
  function analyzeGrass(grassImg) {
    var gw = grassImg.width;
    var gh = grassImg.height;
    var c = document.createElement('canvas');
    c.width = gw;
    c.height = gh;
    var gctx = c.getContext('2d');
    gctx.drawImage(grassImg, 0, 0);
    var data = gctx.getImageData(0, 0, gw, gh).data;

    function isOpaque(x, y) {
      if (x < 0 || y < 0 || x >= gw || y >= gh) return false;
      return data[(y * gw + x) * 4 + 3] > 16;
    }

    var raw = [];
    var minTop = gh;
    var maxBot = -1;
    var x, y, top, bot;
    for (x = 0; x < 128; x++) {
      top = 0;
      while (top < gh && !isOpaque(x, top)) top++;
      bot = gh - 1;
      while (bot >= 0 && !isOpaque(x, bot)) bot--;
      raw.push([top, bot]);
      if (x < 64) {
        if (top < minTop) minTop = top;
      } else if (bot > maxBot) {
        maxBot = bot;
      }
    }
    if (minTop >= gh) minTop = 0;
    if (maxBot < 0) maxBot = gh - 1;

    var topFirst = [];
    var topLast = [];
    var botFirst = [];
    var botLast = [];
    var shift = gh - maxBot - 1;
    for (x = 0; x < 64; x++) {
      topFirst.push(raw[x][0] - minTop);
      topLast.push(raw[x][1] - minTop);
      botFirst.push(raw[x + 64][0] + shift);
      botLast.push(raw[x + 64][1] + shift);
    }
    return {
      width: gw,
      height: gh,
      data: data,
      minTop: minTop,
      topFirst: topFirst,
      topLast: topLast,
      botFirst: botFirst,
      botLast: botLast
    };
  }

  function bakeTerrain(withWall) {
    var mask = new Uint8Array(W * H);
    var x, y;

    // 1. Inverted trapezium island with subtle organic rock contour on sides/bottom, flat top for clean walking
    for (y = PLAT_Y; y <= PLAT_BOT_Y + 6; y++) {
      var t = (y - PLAT_Y) / (PLAT_BOT_Y - PLAT_Y);
      if (t < 0) t = 0;
      if (t > 1.2) continue;
      var easeT = t < 1 ? Math.pow(t, 1.35) : 1;
      var lx = PLAT_LEFT + (PLAT_BOT_LEFT - PLAT_LEFT) * easeT + Math.sin(y * 0.085) * 2.5;
      var rx = PLAT_RIGHT - (PLAT_RIGHT - PLAT_BOT_RIGHT) * easeT + Math.sin(y * 0.078 + 1.4) * 2.5;
      for (x = Math.floor(lx); x <= Math.ceil(rx); x++) {
        if (x < 0 || x >= W) continue;
        var botRipple = Math.sin(x * 0.038 + 0.6) * 3.5 + Math.sin(x * 0.095) * 1.8;
        if (y <= PLAT_BOT_Y + botRipple) {
          mask[y * W + x] = 1;
        }
      }
    }

    // 2. Optional center wall for Portal Gun preset
    if (withWall) {
      var wl = CENTER_X - WALL_HALF_W;
      var wr = CENTER_X + WALL_HALF_W;
      for (y = WALL_TOP_Y; y <= PLAT_Y + 12; y++) {
        var topArch = 0;
        for (x = wl; x <= wr; x++) {
          var dx = (x - CENTER_X) / WALL_HALF_W;
          topArch = dx * dx * 5;
          var sideWav = Math.sin(y * 0.09) * 1.2;
          if (x >= wl + sideWav && x <= wr + sideWav && y >= WALL_TOP_Y + topArch) {
            mask[y * W + x] = 1;
          }
        }
      }
    }

    // Read rock texture pixels
    var tc = document.createElement('canvas');
    tc.width = imgs.tex.width;
    tc.height = imgs.tex.height;
    var tctx = tc.getContext('2d');
    tctx.drawImage(imgs.tex, 0, 0);
    var td = tctx.getImageData(0, 0, tc.width, tc.height).data;
    var tw = tc.width;
    var th = tc.height;

    var outC = document.createElement('canvas');
    outC.width = W;
    outC.height = H;
    var octx = outC.getContext('2d');
    var imgData = octx.createImageData(W, H);
    var out = imgData.data;

    for (y = 0; y < H; y++) {
      var row = y * W;
      var ty = (y % th) * tw;
      for (x = 0; x < W; x++) {
        if (!mask[row + x]) continue;
        var si = (ty + (x % tw)) * 4;
        var di = (row + x) * 4;
        out[di] = td[si];
        out[di + 1] = td[si + 1];
        out[di + 2] = td[si + 2];
        out[di + 3] = td[si + 3];
      }
    }

    // Apply authentic WA Jungle grass fringe along top/bottom exposed edges
    var g = analyzeGrass(imgs.grass);
    var gw = g.width;
    var gh = g.height;
    var gd = g.data;
    var gy, srcY, si2, di2, a, ia;

    for (x = 0; x < W; x++) {
      var gxTop = x & 63;
      var gxBot = 64 + (x & 63);
      var prevSolid = 0;
      for (y = 0; y < H; y++) {
        var solid = mask[y * W + x];
        if (solid && !prevSolid) {
          var first = g.topFirst[gxTop];
          var last = g.topLast[gxTop];
          for (gy = first; gy <= last; gy++) {
            var dy = y + gy - Math.floor((last - first) * 0.45);
            if (dy < 0 || dy >= H) continue;
            srcY = gy + g.minTop;
            if (srcY < 0 || srcY >= gh) continue;
            si2 = (srcY * gw + gxTop) * 4;
            a = gd[si2 + 3];
            if (a < 16) continue;
            di2 = (dy * W + x) * 4;
            if (a > 240) {
              out[di2] = gd[si2];
              out[di2 + 1] = gd[si2 + 1];
              out[di2 + 2] = gd[si2 + 2];
              out[di2 + 3] = 255;
            } else {
              ia = 255 - a;
              out[di2] = (gd[si2] * a + out[di2] * ia) >> 8;
              out[di2 + 1] = (gd[si2 + 1] * a + out[di2 + 1] * ia) >> 8;
              out[di2 + 2] = (gd[si2 + 2] * a + out[di2 + 2] * ia) >> 8;
              out[di2 + 3] = Math.min(255, out[di2 + 3] + a);
            }
          }
        }
        if (!solid && prevSolid) {
          var bFirst = g.botFirst[gxBot];
          var bLast = g.botLast[gxBot];
          for (gy = bFirst; gy <= bLast; gy++) {
            var dy2 = y - (bLast - gy) + 2;
            if (dy2 < 0 || dy2 >= H) continue;
            si2 = (gy * gw + gxBot) * 4;
            a = gd[si2 + 3];
            if (a < 16) continue;
            di2 = (dy2 * W + x) * 4;
            out[di2] = gd[si2];
            out[di2 + 1] = gd[si2 + 1];
            out[di2 + 2] = gd[si2 + 2];
            out[di2 + 3] = Math.max(out[di2 + 3], a);
          }
        }
        prevSolid = solid;
      }
    }

    // Crisp 1px dark outline on outer edges so the floating island pops against the bright WA sky
    var copy = new Uint8ClampedArray(out);
    for (y = 1; y < H - 1; y++) {
      for (x = 1; x < W - 1; x++) {
        var idx = (y * W + x) * 4;
        if (copy[idx + 3] > 20) continue;
        if (
          copy[((y - 1) * W + x) * 4 + 3] > 180 ||
          copy[((y + 1) * W + x) * 4 + 3] > 180 ||
          copy[(y * W + (x - 1)) * 4 + 3] > 180 ||
          copy[(y * W + (x + 1)) * 4 + 3] > 180
        ) {
          out[idx] = 24;
          out[idx + 1] = 20;
          out[idx + 2] = 16;
          out[idx + 3] = 170;
        }
      }
    }

    octx.putImageData(imgData, 0, 0);
    return outC;
  }

  /* ---- Helicopter Dash Airflow Streamlines (exact geometry from helicopter.lua lines 473-506) ---- */
  var HELI_TOP = [[34, -19], [20, -21], [0, -22], [-20, -22], [-38, -21], [-46, -16], [-54, -18]];
  var HELI_BOT = [[34, 6], [24, 16], [10, 22], [-4, 23], [-16, 15], [-28, 4], [-54, 1]];
  var HELI_LINES = [];

  (function buildHeliStreamlines() {
    var noseX = 37;
    var noseY = 3;
    function makeLine(edge, side, k) {
      var gap = 3 + 4 * k;
      var pts = [];
      var x0 = noseX + 3 + gap;
      var y0 = noseY + side * gap * 0.25;
      var x1 = edge[0][0];
      var y1 = edge[0][1] + side * gap;
      var i, t, u;
      for (i = 0; i <= 5; i++) {
        t = i / 5;
        u = 1 - t;
        pts.push([
          u * u * x0 + 2 * u * t * x0 + t * t * x1,
          u * u * y0 + 2 * u * t * y1 + t * t * y1
        ]);
      }
      for (i = 1; i < edge.length; i++) {
        pts.push([edge[i][0], edge[i][1] + side * gap]);
      }
      var last = edge[edge.length - 1];
      pts.push([last[0] - 16 - 6 * k, last[1] + side * gap]);
      var cum = [0];
      for (i = 1; i < pts.length; i++) {
        var ax = pts[i][0] - pts[i - 1][0];
        var ay = pts[i][1] - pts[i - 1][1];
        cum.push(cum[i - 1] + Math.sqrt(ax * ax + ay * ay));
      }
      var grey = 255 - 20 * k;
      return { pts: pts, cum: cum, total: cum[cum.length - 1], grey: grey, k: k };
    }
    for (var k = 0; k < 5; k++) {
      HELI_LINES.push(makeLine(HELI_TOP, -1, k));
      HELI_LINES.push(makeLine(HELI_BOT, 1, k));
    }
  })();

  function heliAlong(line, at) {
    var pts = line.pts;
    var cum = line.cum;
    for (var i = 1; i < pts.length; i++) {
      if (at <= cum[i] || i === pts.length - 1) {
        var span = cum[i] - cum[i - 1];
        var t = span > 0 ? (at - cum[i - 1]) / span : 0;
        return [
          pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t,
          pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t
        ];
      }
    }
    return pts[0];
  }

  /* ---- Preset Variations (hardcoded per mod) ---- */
  var SAW_VARIATIONS = [
    {
      name: 'classic',
      sawSize: 0.56,
      walkStartX: 590,
      jumpAtX: 432,
      jumpVx: -2.3,
      jumpVy: -4.85,
      launchVx: -7.5,
      launchVy: -6.3,
      bloodAfter: 1
    },
    {
      name: 'fast_slice',
      sawSize: 0.62,
      walkStartX: 578,
      jumpAtX: 446,
      jumpVx: -2.8,
      jumpVy: -4.15,
      launchVx: -9.2,
      launchVy: -4.4,
      bloodAfter: 2
    }
  ];

  // Portal parabolas tuned so worm body center hits the exact middle of leftY,
  // then applies portal_velocity.lua rules.worm[3][7] exiting rightY cleanly!
  var PORTAL_VARIATIONS = [
    {
      name: 'low_to_high',
      leftColor: 1,   // 1 = orange, 2 = blue
      rightColor: 2,
      leftY: 194,
      rightY: 146,
      walkStartX: 124,
      jumpAtX: 274,
      jumpVx: 2.65,
      jumpVy: -4.25
    },
    {
      name: 'high_to_low',
      leftColor: 2,
      rightColor: 1,
      leftY: 156,
      rightY: 196,
      walkStartX: 120,
      jumpAtX: 264,
      jumpVx: 2.65,
      jumpVy: -5.8
    },
    {
      name: 'straight_through',
      leftColor: 1,
      rightColor: 2,
      leftY: 182,
      rightY: 182,
      walkStartX: 126,
      jumpAtX: 270,
      jumpVx: 2.8,
      jumpVy: -4.85
    }
  ];

  // Helicopter flies smoothly through waypoints around the Jungle island, then dashes away!
  var HELI_VARIATIONS = [
    {
      name: 'patrol_dash_right',
      startX: -64,
      startY: 118,
      facing: 1,
      waypoints: [
        { x: 255, y: 126, hold: 18 },
        { x: 475, y: 152, hold: 16 },
        { x: 225, y: 102, hold: 20 }
      ],
      dashVx: 15.8,
      dashVy: -3.2,
      dashFacing: 1
    },
    {
      name: 'sweep_dash_left',
      startX: W + 64,
      startY: 112,
      facing: -1,
      waypoints: [
        { x: 485, y: 146, hold: 16 },
        { x: 230, y: 166, hold: 16 },
        { x: 510, y: 98, hold: 20 }
      ],
      dashVx: -16.2,
      dashVy: -2.2,
      dashFacing: -1
    }
  ];

  // Bee preset: Variation 1 kidnaps the walking worm upward; Variation 2 explodes on contact!
  var BEE_VARIATIONS = [
    {
      name: 'kidnap',
      mode: 'kidnap',
      walkStartX: 124,
      walkFacing: 1,
      beeStartX: 660,
      beeStartY: 54,
      hoverX: 465,
      hoverY: 102,
      triggerWormX: 265,
      liftDriftVx: 0.35
    },
    {
      name: 'explode',
      mode: 'explode',
      walkStartX: 590,
      walkFacing: -1,
      beeStartX: 70,
      beeStartY: 58,
      hoverX: 240,
      hoverY: 104,
      triggerWormX: 455,
      blastVx: 8.6,
      blastVy: -6.1
    }
  ];

  function variationsFor(mode) {
    if (mode === 'saw') return SAW_VARIATIONS;
    if (mode === 'portal') return PORTAL_VARIATIONS;
    if (mode === 'heli') return HELI_VARIATIONS;
    return BEE_VARIATIONS;
  }

  /* ---- Runtime showcase state ---- */
  var state = {
    mode: 'saw',        // 'saw' | 'portal' | 'heli' | 'bee'
    autoCycle: true,
    varIndex: 0,
    tick: 0,
    pauseTicks: 0,
    saw: {
      x: CENTER_X,
      y: PLAT_Y + 4,    // Center tucked slightly into grass so upper teeth protrude cleanly behind terrain
      angle: 0,
      rotSpeed: 0.11,
      size: 0.56,
      bloodLevel: 0
    },
    portal: {
      leftX: CENTER_X - WALL_HALF_W - 2,
      rightX: CENTER_X + WALL_HALF_W + 2,
      leftY: 194,
      rightY: 146,
      leftColor: 1,
      rightColor: 2,
      entryFlash: 0,
      exitFlash: 0
    },
    heli: {
      active: false,
      x: -60,
      y: 120,
      vx: 0,
      vy: 0,
      facing: 1,
      angle: 0,
      frame: 0,
      phase: 'patrol',  // 'patrol' | 'windup' | 'dash' | 'done'
      wpIndex: 0,
      holdTicks: 0,
      windupTicks: 0,
      speed: 0,
      flow: 0
    },
    bee: {
      active: false,
      x: 660,
      y: 54,
      vx: 0,
      vy: 0,
      facing: -1,
      rot: 0,
      frame: 0,
      animTick: 0,
      phase: 'hover',   // 'hover' | 'chase' | 'kidnap' | 'gone'
      carrying: false
    },
    explosion: {
      active: false,
      x: 0,
      y: 0,
      tick: 0
    },
    worm: {
      visible: true,
      phase: 'walk',    // 'walk' | 'jump_prep' | 'jump_air' | 'hurt_fly' | 'kidnapped' | 'walk_out' | 'done'
      x: 590,
      y: PLAT_Y,
      vx: 0,
      vy: 0,
      facing: -1,       // -1 = left, +1 = right
      walkStartX: 590,
      walkPhase: 0,
      prepTick: 0,
      lnkTick: -1,
      flySheetTick: 0,
      alpha: 1,
      teleported: false
    },
    particles: []
  };

  /* Deterministic-feel fast LCG for lightweight sparks & glow particles */
  var rngSeed = 0x504F5254;
  function rand(lo, hi) {
    rngSeed = (rngSeed * 1664525 + 1013904223) >>> 0;
    return lo + (hi - lo) * (rngSeed / 4294967296);
  }

  function spawnSpark(x, y, vx, vy, r, g, b, life, size, gravity) {
    if (state.particles.length > 220) return;
    state.particles.push({
      kind: 'spark',
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      r: r,
      g: g,
      b: b,
      age: 0,
      life: life,
      size: size,
      gravity: gravity,
      drag: 0.985,
      randomness: 0
    });
  }

  // Standard multi-glow particle matching portal_effects.lua (Effects:particle with lightning_glow.png)
  function spawnGlowParticle(x, y, vx, vy, colour, shadeIdx, life, startSize, endSize, resistance, gravity, randomness, alpha) {
    if (state.particles.length > 220) return;
    state.particles.push({
      kind: 'glow',
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      colour: colour,
      shadeIdx: shadeIdx,
      age: 0,
      life: life,
      startSize: startSize,
      endSize: endSize,
      drag: 1 / (1 + resistance),
      gravity: gravity,
      randomness: randomness,
      alpha: alpha
    });
  }

  function spawnSawHitSparks(x, y) {
    var i, a, sp;
    for (i = 0; i < 24; i++) {
      a = rand(0, Math.PI * 2);
      sp = rand(1.6, 6.2);
      // Authentic saw.lua blood red (190, 20, 20) + bright crimson droplets
      spawnSpark(x, y, Math.cos(a) * sp - 1.4, Math.sin(a) * sp - 2.0, Math.floor(rand(175, 235)), Math.floor(rand(16, 36)), 22, Math.floor(rand(20, 42)), rand(2.5, 5.0), 0.16);
    }
    for (i = 0; i < 8; i++) {
      a = rand(0, Math.PI * 2);
      sp = rand(2.4, 6.6);
      spawnSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 1.0, 255, 240, 195, Math.floor(rand(10, 18)), rand(2, 3.6), 0.06);
    }
  }

  // Exact feel of portal_effects.lua Effects:ambient (cluster of standard glows rising softly)
  function spawnPortalAmbient(x, y, colour) {
    var a = rand(0, Math.PI * 2);
    var sp = rand(1.4, 3.2);
    var shade = Math.floor(rand(0, 4));
    var sz = 128 * rand(0.14, 0.36);
    spawnGlowParticle(
      x + rand(-4, 4),
      y + rand(-24, 24),
      Math.cos(a) * sp,
      Math.sin(a) * sp,
      colour,
      shade,
      Math.floor(rand(14, 20)),
      sz,
      2,
      0.5,
      -0.12,
      0.7,
      0.78
    );
  }

  // Exact feel of portal_effects.lua Effects:transport (layered standard glows bursting outward)
  function spawnPortalBurst(x, y, colour) {
    var i, a, sp, shade, sz;
    for (i = 0; i < 10; i++) {
      a = rand(0, Math.PI * 2);
      sp = rand(2.5, 6.8);
      shade = Math.floor(rand(0, 4));
      sz = 128 * rand(0.32, 0.88);
      spawnGlowParticle(
        x + rand(-6, 6),
        y + rand(-14, 14),
        Math.cos(a) * sp,
        Math.sin(a) * sp,
        colour,
        shade,
        Math.floor(rand(24, 38)),
        sz,
        3,
        0.48,
        -0.1,
        1.6,
        0.92
      );
    }
  }

  function turnTowardDeg(from, to, step) {
    var d = ((to - from + 540) % 360) - 180;
    if (d > step) d = step;
    else if (d < -step) d = -step;
    return (from + d + 360) % 360;
  }

  function resetScenario() {
    state.particles = [];
    state.pauseTicks = 0;
    state.heli.active = false;
    state.bee.active = false;
    state.bee.carrying = false;
    state.explosion.active = false;
    state.explosion.tick = 0;

    var w = state.worm;
    w.visible = true;
    w.alpha = 1;
    w.prepTick = 0;
    w.lnkTick = -1;
    w.flySheetTick = 0;
    w.walkPhase = 0;
    w.teleported = false;

    if (state.mode === 'saw') {
      var sv = SAW_VARIATIONS[state.varIndex % SAW_VARIATIONS.length];
      state.saw.size = sv.sawSize;
      state.saw.bloodLevel = 0;
      state.saw.rotSpeed = 0.11;

      w.phase = 'walk';
      w.facing = -1;
      w.walkStartX = sv.walkStartX;
      w.x = sv.walkStartX;
      w.y = PLAT_Y;
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'portal') {
      var pv = PORTAL_VARIATIONS[state.varIndex % PORTAL_VARIATIONS.length];
      state.portal.leftY = pv.leftY;
      state.portal.rightY = pv.rightY;
      state.portal.leftColor = pv.leftColor;
      state.portal.rightColor = pv.rightColor;
      state.portal.entryFlash = 0;
      state.portal.exitFlash = 0;

      w.phase = 'walk';
      w.facing = 1;
      w.walkStartX = pv.walkStartX;
      w.x = pv.walkStartX;
      w.y = PLAT_Y;
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'heli') {
      var hv = HELI_VARIATIONS[state.varIndex % HELI_VARIATIONS.length];
      w.visible = false;
      w.phase = 'done';

      var h = state.heli;
      h.active = true;
      h.x = hv.startX;
      h.y = hv.startY;
      h.vx = hv.facing * 2.5;
      h.vy = 0;
      h.facing = hv.facing;
      h.angle = 0;
      h.frame = 0;
      h.phase = 'patrol';
      h.wpIndex = 0;
      h.holdTicks = 0;
      h.windupTicks = 0;
      h.speed = 2.5;
      h.flow = 0;
    } else if (state.mode === 'bee') {
      var bv = BEE_VARIATIONS[state.varIndex % BEE_VARIATIONS.length];
      w.phase = 'walk';
      w.facing = bv.walkFacing;
      w.walkStartX = bv.walkStartX;
      w.x = bv.walkStartX;
      w.y = PLAT_Y;
      w.vx = 0;
      w.vy = 0;

      var b = state.bee;
      b.active = true;
      b.x = bv.beeStartX;
      b.y = bv.beeStartY;
      b.vx = 0;
      b.vy = 0;
      b.facing = bv.beeStartX > CENTER_X ? -1 : 1;
      b.rot = 0;
      b.frame = 0;
      b.animTick = 0;
      b.phase = 'hover';
      b.carrying = false;
    }
    syncUiStatus();
  }

  function advanceNextRun() {
    if (state.autoCycle) {
      var idx = MOD_ORDER.indexOf(state.mode);
      var nextIdx = (idx + 1) % MOD_ORDER.length;
      state.mode = MOD_ORDER[nextIdx];
      if (nextIdx === 0) {
        state.varIndex++;
      }
    } else {
      var total = variationsFor(state.mode).length;
      state.varIndex = (state.varIndex + 1) % total;
    }
    resetScenario();
  }

  /* ---- 50 Hz Simulation Tick ---- */
  function stepSim() {
    state.tick++;

    // Update particles (saw blood sparks + portal standard glows)
    var i, p, ra, rs;
    for (i = state.particles.length - 1; i >= 0; i--) {
      p = state.particles[i];
      p.age++;
      if (p.age >= p.life) {
        state.particles.splice(i, 1);
      } else {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        if (p.randomness > 0) {
          ra = rand(0, Math.PI * 2);
          rs = rand(0, p.randomness);
          p.vx += Math.cos(ra) * rs;
          p.vy += Math.sin(ra) * rs;
        }
      }
    }

    // Update WA stock explosion (elipse50 + circle50 + expow only)
    if (state.explosion.active) {
      state.explosion.tick++;
      if (state.explosion.tick >= 44) {
        state.explosion.active = false;
      }
    }

    if (state.mode === 'saw') {
      state.saw.angle = (state.saw.angle + state.saw.rotSpeed) % (Math.PI * 2);
    } else if (state.mode === 'portal') {
      if (state.portal.entryFlash > 0) state.portal.entryFlash--;
      if (state.portal.exitFlash > 0) state.portal.exitFlash--;
      if (state.tick % 3 === 0) {
        spawnPortalAmbient(state.portal.leftX, state.portal.leftY, state.portal.leftColor);
        spawnPortalAmbient(state.portal.rightX, state.portal.rightY, state.portal.rightColor);
      }
    }

    if (state.pauseTicks > 0) {
      state.pauseTicks--;
      if (state.pauseTicks === 0) {
        advanceNextRun();
      }
      return;
    }

    var w = state.worm;
    if (state.mode === 'saw') {
      stepSawWorm(w);
    } else if (state.mode === 'portal') {
      stepPortalWorm(w);
    } else if (state.mode === 'heli') {
      stepHeli();
    } else if (state.mode === 'bee') {
      stepBeeScenario(w);
    }
  }

  function stepWalkCycle(w) {
    w.walkPhase += WALK_PHASE_STEP;
    if (w.walkPhase >= 65536) {
      w.walkPhase -= 65536;
      w.walkStartX += w.facing * 9;
    }
    var idx = Math.floor((15 * (w.walkPhase & 65535)) / 65536);
    if (idx > 14) idx = 14;
    w.x = w.walkStartX + w.facing * WALK_EASE[idx];
    w.y = PLAT_Y;
  }

  function stepSawWorm(w) {
    var sv = SAW_VARIATIONS[state.varIndex % SAW_VARIATIONS.length];
    if (w.phase === 'walk') {
      stepWalkCycle(w);
      w.alpha = Math.min(1, Math.max(0, (PLAT_RIGHT - 18 - w.x) / 36));
      if (w.x <= sv.jumpAtX) {
        w.phase = 'jump_prep';
        w.prepTick = 0;
        w.alpha = 1;
      }
    } else if (w.phase === 'jump_prep') {
      w.prepTick++;
      if (w.prepTick >= 10) {
        w.phase = 'jump_air';
        w.vx = sv.jumpVx;
        w.vy = sv.jumpVy;
        w.lnkTick = -1;
      }
    } else if (w.phase === 'jump_air') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;

      if (w.lnkTick < 0 && w.vy >= -0.9) {
        w.lnkTick = 0;
      } else if (w.lnkTick >= 0 && w.lnkTick < 14) {
        w.lnkTick++;
      }

      var dx = w.x - state.saw.x;
      var dy = (w.y - 10) - state.saw.y;
      var hitR = 100 * state.saw.size + 6;
      if (dx * dx + dy * dy <= hitR * hitR) {
        w.phase = 'hurt_fly';
        w.vx = sv.launchVx;
        w.vy = sv.launchVy;
        w.facing = -1;
        state.saw.angle += state.saw.rotSpeed * 3.0;
        state.saw.bloodLevel = sv.bloodAfter;
        spawnSawHitSparks(w.x, w.y - 10);
      }
    } else if (w.phase === 'hurt_fly') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;
      w.flySheetTick++;

      if (w.flySheetTick < 26 && w.flySheetTick % 2 === 0) {
        spawnSpark(w.x, w.y - 8, rand(-0.5, 0.5), rand(-0.5, 0.5), 205, 22, 22, 18, 2.8, 0.14);
      }

      if (w.x < -50 || w.y > H + 60) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    }
  }

  function stepPortalWorm(w) {
    var pv = PORTAL_VARIATIONS[state.varIndex % PORTAL_VARIATIONS.length];
    if (w.phase === 'walk') {
      stepWalkCycle(w);
      w.alpha = Math.min(1, Math.max(0, (w.x - (PLAT_LEFT + 18)) / 36));
      if (w.x >= pv.jumpAtX) {
        w.phase = 'jump_prep';
        w.prepTick = 0;
        w.alpha = 1;
      }
    } else if (w.phase === 'jump_prep') {
      w.prepTick++;
      if (w.prepTick >= 10) {
        w.phase = 'jump_air';
        w.vx = pv.jumpVx;
        w.vy = pv.jumpVy;
        w.lnkTick = -1;
      }
    } else if (w.phase === 'jump_air') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;

      if (w.lnkTick < 0 && w.vy >= -0.9) {
        w.lnkTick = 0;
      } else if (w.lnkTick >= 0 && w.lnkTick < 14) {
        w.lnkTick++;
      }

      // Check real portal opening crossing (worm body center against left portal face)
      var bodyY = w.y - WORM_FEET_OFFSET;
      if (
        !w.teleported &&
        w.x >= state.portal.leftX - 4 &&
        Math.abs(bodyY - state.portal.leftY) <= 38
      ) {
        w.teleported = true;
        spawnPortalBurst(state.portal.leftX, state.portal.leftY, state.portal.leftColor);
        state.portal.entryFlash = 14;

        // Authentic portal_velocity.lua rules.worm[3][7] (left-wall entry -> right-wall exit):
        var nvx = w.vx;
        if (nvx < 2.2) nvx = Math.max(2.4, Math.abs(nvx));
        var nvy = w.vy > 0 ? -Math.max(1.8, Math.min(2.6, w.vy)) : Math.min(-1.6, w.vy);

        // Place worm right outside exit portal plane, keeping natural vertical offset
        var offsetFromCenter = Math.max(-10, Math.min(10, bodyY - state.portal.leftY));
        w.x = state.portal.rightX + 8;
        w.y = state.portal.rightY + offsetFromCenter + WORM_FEET_OFFSET;
        w.vx = nvx;
        w.vy = nvy;
        w.facing = 1;
        w.lnkTick = -1; // Clean exit arc: wflyup -> wflylnk -> wflydn!

        spawnPortalBurst(state.portal.rightX, state.portal.rightY, state.portal.rightColor);
        state.portal.exitFlash = 14;
      }

      // Land cleanly on right platform surface
      if (w.teleported && w.vy > 0 && w.y >= PLAT_Y) {
        w.y = PLAT_Y;
        w.vx = 0;
        w.vy = 0;
        w.phase = 'walk_out';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (w.phase === 'walk_out') {
      stepWalkCycle(w);
      var distToEdge = (PLAT_RIGHT - 16) - w.x;
      if (distToEdge < 42) {
        w.alpha = Math.max(0, distToEdge / 42);
      }
      if (w.x >= PLAT_RIGHT - 16) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    }
  }

  /* ---- Helicopter Simulation (helicopter.lua flight + dash + airflow streamlines) ---- */
  function stepHeli() {
    var hv = HELI_VARIATIONS[state.varIndex % HELI_VARIATIONS.length];
    var h = state.heli;
    if (!h.active) return;

    h.frame = (h.frame + 1) % 3;

    if (h.phase === 'patrol') {
      var wp = hv.waypoints[h.wpIndex];
      var dx = wp.x - h.x;
      var dy = wp.y - h.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var maxSpeed = dist < 60 ? Math.max(1.2, (dist / 60) * 4.4) : 4.4;
      var wantVx = dist > 1 ? (dx / dist) * maxSpeed : 0;
      var wantVy = dist > 1 ? (dy / dist) * maxSpeed : 0;
      // Gentle hover bobbing
      wantVy += Math.sin(state.tick * 0.14) * 0.45;

      h.vx += (wantVx - h.vx) * 0.1;
      h.vy += (wantVy - h.vy) * 0.1;
      h.x += h.vx;
      h.y += h.vy;

      if (Math.abs(h.vx) > 0.35) {
        h.facing = h.vx > 0 ? 1 : -1;
      }

      var targetTilt = Math.sin(h.vx / 24) * (180 / Math.PI) * 1.45;
      h.angle = turnTowardDeg(h.angle, (targetTilt + 360) % 360, 12);

      if (dist < 18) {
        h.holdTicks++;
        if (h.holdTicks >= wp.hold) {
          h.holdTicks = 0;
          h.wpIndex++;
          if (h.wpIndex >= hv.waypoints.length) {
            h.phase = 'windup';
            h.windupTicks = 0;
          }
        }
      }
    } else if (h.phase === 'windup') {
      // Brief anticipation bank before hitting Shift to dash!
      h.windupTicks++;
      h.facing = hv.dashFacing;
      h.vx *= 0.86;
      h.vy *= 0.86;
      h.x += h.vx;
      h.y += h.vy;
      var noseDeg = (Math.atan2(hv.dashVy, hv.dashVx) * 180 / Math.PI) + (h.facing < 0 ? 180 : 0);
      h.angle = turnTowardDeg(h.angle, (noseDeg + 360) % 360, 14);
      if (h.windupTicks >= 12) {
        h.phase = 'dash';
      }
    } else if (h.phase === 'dash') {
      // High-speed helicopter dash (helicopter.lua lines 282-292, 359-364)
      h.vx += (hv.dashVx - h.vx) * 0.24;
      h.vy += (hv.dashVy - h.vy) * 0.24;
      h.x += h.vx;
      h.y += h.vy;
      h.facing = h.vx >= 0 ? 1 : -1;
      var dashTilt = (Math.atan2(h.vy, h.vx) * 180 / Math.PI) + (h.facing < 0 ? 180 : 0);
      h.angle = turnTowardDeg(h.angle, (dashTilt + 360) % 360, 26);

      if (h.x < -110 || h.x > W + 110 || h.y < -110 || h.y > H + 110) {
        h.active = false;
        h.phase = 'done';
        state.pauseTicks = 24;
      }
    }

    h.speed = Math.sqrt(h.vx * h.vx + h.vy * h.vy);
    var flowStep = Math.min(4 + 0.7 * h.speed, 20);
    h.flow = (h.flow + flowStep) % 100000;
  }

  /* ---- Keeper Bee Simulation (bee.lua kidnap upward OR explode -> WA blast) ---- */
  function stepBeeScenario(w) {
    var bv = BEE_VARIATIONS[state.varIndex % BEE_VARIATIONS.length];
    var b = state.bee;

    // 1. Update bee wing-flap animation (bee.lua lines 675-684)
    if (b.active) {
      var speedPx = Math.abs(b.vx) + Math.abs(b.vy);
      var hold = Math.max(2, 5 - speedPx * 0.45);
      b.animTick++;
      if (b.animTick >= hold) {
        b.animTick = 0;
        b.frame = (b.frame + 1) % 4;
      }
    }

    // 2. Worm movement
    if (w.phase === 'walk') {
      stepWalkCycle(w);
      if (bv.walkFacing > 0) {
        w.alpha = Math.min(1, Math.max(0, (w.x - (PLAT_LEFT + 18)) / 36));
      } else {
        w.alpha = Math.min(1, Math.max(0, (PLAT_RIGHT - 18 - w.x) / 36));
      }
    } else if (w.phase === 'hurt_fly') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;
      w.flySheetTick++;
      if (w.x < -55 || w.x > W + 55 || w.y > H + 65) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    }

    if (!b.active) return;

    // 3. Bee AI states
    if (b.phase === 'hover') {
      // Swoop down to patrol/hover spot over the island while waiting for worm to enter sensor range
      var hdx = bv.hoverX - b.x;
      var hdy = (bv.hoverY + Math.sin(state.tick * 0.16) * 8) - b.y;
      var hdist = Math.sqrt(hdx * hdx + hdy * hdy);
      var hsp = hdist > 40 ? 4.4 : Math.max(0.8, hdist * 0.1);
      var hwx = hdist > 0.5 ? (hdx / hdist) * hsp : 0;
      var hwy = hdist > 0.5 ? (hdy / hdist) * hsp : 0;
      b.vx += (hwx - b.vx) * 0.12;
      b.vy += (hwy - b.vy) * 0.12;
      b.x += b.vx;
      b.y += b.vy;
      if (Math.abs(b.vx) > 0.25) b.facing = b.vx > 0 ? 1 : -1;
      var hAng = Math.atan2(b.vy, Math.abs(b.vx) + 0.001) * (180 / Math.PI);
      hAng = Math.max(-55, Math.min(55, hAng));
      b.rot += (hAng - b.rot) * 0.18;

      var wormReady = bv.walkFacing > 0 ? (w.x >= bv.triggerWormX) : (w.x <= bv.triggerWormX);
      if (wormReady) {
        b.phase = 'chase';
      }
    } else if (b.phase === 'chase') {
      var tx = w.x;
      var ty = w.y - 14;
      var cdx = tx - b.x;
      var cdy = ty - b.y;
      var cdist = Math.sqrt(cdx * cdx + cdy * cdy);
      var chaseSpeed = 6.2;
      if (cdist > 0.5) {
        b.vx += ((cdx / cdist) * chaseSpeed - b.vx) * 0.18;
        b.vy += ((cdy / cdist) * chaseSpeed - b.vy) * 0.18;
      }
      b.x += b.vx;
      b.y += b.vy;
      if (Math.abs(b.vx) > 0.15) b.facing = b.vx > 0 ? 1 : -1;
      var cAng = Math.atan2(b.vy, Math.abs(b.vx) + 0.001) * (180 / Math.PI);
      cAng = Math.max(-63, Math.min(63, cAng));
      b.rot += (cAng - b.rot) * 0.24;

      if (cdist <= 22) {
        if (bv.mode === 'kidnap') {
          // Authentic bee.lua startSting: head down (90 deg), stinger up under worm, lift upward!
          b.phase = 'kidnap';
          b.carrying = true;
          b.vx = bv.liftDriftVx;
          b.vy = -3.4;
          b.rot = 90;
          w.phase = 'kidnapped';
          w.x = b.x;
          w.y = b.y - 12;
        } else {
          // Variation 2: Explode on contact with WA elipse50 + circle50 + POW/BAM! (no particles!)
          b.active = false;
          b.phase = 'gone';
          state.explosion.active = true;
          state.explosion.x = w.x;
          state.explosion.y = w.y - 12;
          state.explosion.tick = 0;

          w.phase = 'hurt_fly';
          w.vx = bv.blastVx;
          w.vy = bv.blastVy;
          w.facing = bv.blastVx >= 0 ? 1 : -1;
          w.flySheetTick = 0;
        }
      }
    } else if (b.phase === 'kidnap') {
      // Lift the worm straight upward off the top of the screen
      b.vx = bv.liftDriftVx + Math.sin(state.tick * 0.22) * 0.45;
      b.vy = -3.6;
      b.x += b.vx;
      b.y += b.vy;
      b.rot = 90;

      // Worm sits perched right above the bee's stinger (bee.lua STING_GAP_PX = 18)
      w.x = b.x;
      w.y = b.y - 8;

      if (b.y < -45) {
        b.active = false;
        b.phase = 'gone';
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    }
  }

  /* ---- Rendering ---- */
  function drawSawBehindTerrain() {
    var sheet = imgs.sawsheet;
    if (!sheet) return;
    var s = state.saw;
    var drawSize = 220 * s.size;
    var half = drawSize * 0.5;

    // 1. Stationary hub (frame 3 normal, frame 4 bloody)
    var innerFrame = s.bloodLevel >= 2 ? 4 : 3;
    ctx.drawImage(sheet, 0, innerFrame * 220, 220, 220, Math.round(s.x - half), Math.round(s.y - half), drawSize, drawSize);

    // 2. Spinning outer blade (frames 0/1/2 normal -> bloody)
    var outerFrame = s.bloodLevel;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);
    ctx.drawImage(sheet, 0, outerFrame * 220, 220, 220, -half, -half, drawSize, drawSize);
    ctx.restore();
  }

  function drawPortalQuad(x, y, colour, flash) {
    var img = colour === 1 ? imgs.portal_orange : imgs.portal_blue;
    if (!img) return;
    var pulse = 1 + Math.sin(state.tick * 0.18 + colour * 2) * 0.04 + (flash > 0 ? (flash / 14) * 0.14 : 0);
    var pw = 34 * pulse;
    var ph = 86 * pulse;
    var glows = colour === 1 ? glowCanvases.orange : glowCanvases.blue;

    // Soft additive halo using alpha-keyed standard glow (zero black square!)
    if (glows.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 + (flash > 0 ? (flash / 14) * 0.45 : 0);
      var haloW = 74 * pulse;
      var haloH = 120 * pulse;
      ctx.drawImage(glows[1], Math.round(x - haloW * 0.5), Math.round(y - haloH * 0.5), haloW, haloH);
      if (flash > 0) {
        var burstSz = 88 + flash * 3.5;
        ctx.globalAlpha = Math.min(1, flash / 10);
        ctx.drawImage(glows[0], Math.round(x - burstSz * 0.5), Math.round(y - burstSz * 0.5), burstSz, burstSz);
      }
      ctx.restore();
    }

    // Crisp portal quad sprite (already alpha-transparent)
    ctx.save();
    ctx.drawImage(img, Math.round(x - pw * 0.5), Math.round(y - ph * 0.5), pw, ph);
    ctx.restore();
  }

  function drawHeliStreaks(h) {
    var air = Math.max(0, Math.min(1, (h.speed - 7.5) / (15 - 7.5)));
    if (air <= 0) return;

    var linesToDraw = Math.ceil(5 * air);
    var streaksPerLine = 1 + Math.ceil(3 * air);
    var length = Math.min(12 + 0.8 * h.speed, 36);
    var rad = (h.angle || 0) * (Math.PI / 180);
    var cos = Math.cos(rad);
    var sin = Math.sin(rad);
    var ax = h.facing * cos;
    var ay = h.facing * sin;
    var dx = -sin;
    var dy = cos;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.6;

    var i, n, j, line, loopLen, strength, start, from, to, t, at, pt, sx, sy, fade, alpha;
    for (i = 0; i < HELI_LINES.length; i++) {
      line = HELI_LINES[i];
      if (line.k >= linesToDraw) continue;
      loopLen = line.total + length;
      strength = air * (1 - 0.1 * line.k);
      for (n = 0; n < streaksPerLine; n++) {
        start = ((h.flow + loopLen * (n / 4 + i * 0.37)) % loopLen) - length;
        from = Math.max(0, start);
        to = Math.min(line.total, start + length);
        if (to - from < 3) continue;

        fade = Math.max(0, Math.min(1, Math.min(((from + to) * 0.5) / 10, (line.total - (from + to) * 0.5) / 30)));
        alpha = 0.85 * strength * fade;
        if (alpha <= 0.03) continue;

        ctx.strokeStyle = 'rgba(' + line.grey + ',' + line.grey + ',' + line.grey + ',' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        for (j = 0; j < 5; j++) {
          t = j / 4;
          at = from + (to - from) * t;
          pt = heliAlong(line, at);
          sx = h.x + ax * pt[0] + dx * pt[1];
          sy = h.y + ay * pt[0] + dy * pt[1];
          if (j === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawHeli() {
    var h = state.heli;
    if (!h.active || !imgs.heli_flying) return;

    ctx.save();
    ctx.translate(Math.round(h.x), Math.round(h.y));
    ctx.rotate((h.angle || 0) * (Math.PI / 180));
    if (h.facing < 0) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(imgs.heli_flying, 0, h.frame * 105, 105, 105, -52.5, -52.5, 105, 105);
    ctx.restore();

    drawHeliStreaks(h);
  }

  function drawBee() {
    var b = state.bee;
    if (!b.active || !imgs.bee_flight) return;

    ctx.save();
    ctx.translate(Math.round(b.x), Math.round(b.y));
    if (b.facing < 0) {
      ctx.scale(-1, 1);
    }
    ctx.rotate((b.rot || 0) * (Math.PI / 180));
    ctx.drawImage(imgs.bee_flight, 0, b.frame * 32, 32, 32, -16, -16, 32, 32);
    ctx.restore();
  }

  // Classic WA stock explosion: strictly ONLY elipse50, circle50, and comic POW/BAM! (no particles!)
  function drawWAExplosion() {
    var ex = state.explosion;
    if (!ex.active) return;
    var t = ex.tick;

    // 1. Expanding shockwave ellipse (elipse50.png: 20 frames of 150x150, 2 ticks per frame)
    if (imgs.elipse50) {
      var ef = Math.floor(t / 2);
      if (ef < 20) {
        ctx.drawImage(imgs.elipse50, 0, ef * 150, 150, 150, Math.round(ex.x - 75), Math.round(ex.y - 75), 150, 150);
      }
    }

    // 2. Bright core blast circle (circle50.png: 8 frames of 100x100, 2 ticks per frame)
    if (imgs.circle50) {
      var cf = Math.floor(t / 2);
      if (cf < 8) {
        ctx.drawImage(imgs.circle50, 0, cf * 100, 100, 100, Math.round(ex.x - 50), Math.round(ex.y - 50), 100, 100);
      }
    }

    // 3. Comic explosion text (expow.png: 12 frames of 60x60, 2 ticks per frame, starts right on impact)
    if (imgs.expow) {
      var pf = Math.floor(t / 2);
      if (pf < 12) {
        ctx.drawImage(imgs.expow, 0, pf * 60, 60, 60, Math.round(ex.x - 30), Math.round(ex.y - 34), 60, 60);
      }
    }
  }

  function drawWormSprite(sheet, frameIdx, drawX, drawY, facing, alpha) {
    if (!sheet) return;
    var maxFrames = Math.floor(sheet.height / 60);
    var f = ((frameIdx % maxFrames) + maxFrames) % maxFrames;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(Math.round(drawX), Math.round(drawY - WORM_FEET_OFFSET));
    if (facing > 0) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(sheet, 0, f * 60, 60, 60, -30, -30, 60, 60);
    ctx.restore();
  }

  function drawWorm() {
    var w = state.worm;
    if (!w.visible || w.alpha <= 0.01) return;

    if (w.phase === 'walk' || w.phase === 'walk_out') {
      var walkIdx = Math.floor((15 * (w.walkPhase & 65535)) / 65536);
      if (walkIdx > 14) walkIdx = 14;
      drawWormSprite(imgs.wwalk, walkIdx, w.walkStartX, w.y, w.facing, w.alpha);
    } else if (w.phase === 'jump_prep') {
      var jf = Math.min(9, Math.floor((w.prepTick / 10) * 10));
      drawWormSprite(imgs.wjump, jf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'jump_air') {
      if (w.lnkTick >= 0 && w.lnkTick < 14) {
        var lf = Math.min(6, Math.floor(w.lnkTick / 2));
        drawWormSprite(imgs.wflylnk, lf, w.x, w.y, w.facing, w.alpha);
      } else if (w.vy < 0) {
        var uf = Math.floor(state.tick / 3) % 2;
        drawWormSprite(imgs.wflyup, uf, w.x, w.y, w.facing, w.alpha);
      } else {
        var df = Math.floor(state.tick / 3) % 2;
        drawWormSprite(imgs.wflydn, df, w.x, w.y, w.facing, w.alpha);
      }
    } else if (w.phase === 'kidnapped') {
      // Struggling worm lifted upward by the Keeper Bee
      var kf = Math.floor(state.tick / 3) % 2;
      drawWormSprite(imgs.wflyup, kf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'hurt_fly') {
      var cycle = (Math.floor(Math.abs(w.x + w.y) / 20)) & 3;
      if (cycle >= 3) cycle = 4 - cycle;
      var flySheet = cycle === 0 ? imgs.wfly1 : (cycle === 1 ? imgs.wfly2 : imgs.wfly3);

      var flyFacing = w.vx >= 0 ? 1 : -1;
      var theta = Math.atan2(Math.abs(w.vx), -w.vy);
      var angleFrame = Math.round((theta / Math.PI) * 31);
      if (angleFrame < 0) angleFrame = 0;
      if (angleFrame > 31) angleFrame = 31;
      drawWormSprite(flySheet, angleFrame, w.x, w.y, flyFacing, w.alpha);
    }
  }

  function drawParticles() {
    var i, p, t, alpha, sz, set, glowCanvas;
    for (i = 0; i < state.particles.length; i++) {
      p = state.particles[i];
      t = p.age / p.life;
      if (p.kind === 'glow') {
        set = p.colour === 1 ? glowCanvases.orange : glowCanvases.blue;
        if (!set || set.length === 0) continue;
        // Shift gradually from brighter tint toward deeper tint over life (like portal_effects.lua)
        var sIdx = Math.min(set.length - 1, Math.floor(p.shadeIdx * 0.5 + t * (set.length - 1)));
        glowCanvas = set[sIdx];
        sz = p.startSize + t * (p.endSize - p.startSize);
        if (sz < 1) continue;
        alpha = p.alpha * Math.max(0, 1 - t);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = alpha;
        ctx.drawImage(glowCanvas, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
        ctx.restore();
      } else {
        alpha = Math.max(0, 1 - t);
        sz = Math.max(1, p.size * (1 - t * 0.6));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgb(' + p.r + ',' + p.g + ',' + p.b + ')';
        ctx.fillRect(Math.round(p.x - sz * 0.5), Math.round(p.y - sz * 0.5), Math.ceil(sz), Math.ceil(sz));
        ctx.restore();
      }
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;

    // 1. Saw draws BEHIND terrain (z-plane behind terrain)
    if (state.mode === 'saw') {
      drawSawBehindTerrain();
    }

    // 2. Terrain platform (plus center wall in Portal mode)
    var terrain = state.mode === 'portal' ? terrainPortalCanvas : terrainBaseCanvas;
    if (terrain) {
      ctx.drawImage(terrain, 0, 0);
    }

    // 3. Portals sit glowing on both faces of the center wall (independent heights!)
    if (state.mode === 'portal') {
      drawPortalQuad(state.portal.leftX, state.portal.leftY, state.portal.leftColor, state.portal.entryFlash);
      drawPortalQuad(state.portal.rightX, state.portal.rightY, state.portal.rightColor, state.portal.exitFlash);
    }

    // 4. Worm, Helicopter, Bee, Particles, and WA Explosion in front of terrain
    drawWorm();
    if (state.mode === 'heli') {
      drawHeli();
    } else if (state.mode === 'bee') {
      drawBee();
    }
    drawParticles();
    drawWAExplosion();
  }

  /* ---- UI Wiring ---- */
  function syncUiStatus() {
    var btns = document.querySelectorAll('[data-showcase-mod]');
    var i, btn, m;
    for (i = 0; i < btns.length; i++) {
      btn = btns[i];
      m = btn.getAttribute('data-showcase-mod');
      if (m === state.mode) {
        if (btn.className.indexOf('active') === -1) btn.className += ' active';
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.className = btn.className.replace(/\s*active\b/g, '');
        btn.setAttribute('aria-pressed', 'false');
      }
    }
    var cycleBtn = document.getElementById('showcase-cycle-btn');
    if (cycleBtn) {
      if (state.autoCycle) {
        if (cycleBtn.className.indexOf('active') === -1) cycleBtn.className += ' active';
        cycleBtn.setAttribute('aria-pressed', 'true');
      } else {
        cycleBtn.className = cycleBtn.className.replace(/\s*active\b/g, '');
        cycleBtn.setAttribute('aria-pressed', 'false');
      }
    }
    var varBadge = document.getElementById('showcase-var-badge');
    if (varBadge) {
      var total = variationsFor(state.mode).length;
      varBadge.textContent = ((state.varIndex % total) + 1) + ' / ' + total;
    }
  }

  function wireControls() {
    var btns = document.querySelectorAll('[data-showcase-mod]');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var nextMode = btn.getAttribute('data-showcase-mod');
          if (!nextMode) return;
          var total = variationsFor(nextMode).length;
          if (state.mode === nextMode) {
            state.varIndex = (state.varIndex + 1) % total;
          } else {
            state.mode = nextMode;
            state.varIndex = 0;
          }
          state.autoCycle = false;
          resetScenario();
        });
      })(btns[i]);
    }

    var cycleBtn = document.getElementById('showcase-cycle-btn');
    if (cycleBtn) {
      cycleBtn.addEventListener('click', function () {
        state.autoCycle = !state.autoCycle;
        syncUiStatus();
      });
    }

    var nextVarBtn = document.getElementById('showcase-next-var');
    if (nextVarBtn) {
      nextVarBtn.addEventListener('click', function () {
        var total = variationsFor(state.mode).length;
        state.varIndex = (state.varIndex + 1) % total;
        resetScenario();
      });
    }
  }

  /* ---- 50 Hz fixed-timestep animation loop ---- */
  var lastTime = 0;
  var accum = 0;
  var TICK_MS = 20; // 50 Hz

  function loop(now) {
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(function () { cb(Date.now()); }, 20); };
    raf(loop);
    if (!ready || document.hidden) {
      lastTime = now;
      return;
    }
    if (!lastTime) lastTime = now;
    var dt = Math.min(100, now - lastTime);
    lastTime = now;
    accum += dt;
    while (accum >= TICK_MS) {
      stepSim();
      accum -= TICK_MS;
    }
    render();
  }

  function onLoaded() {
    bakeAllGlows();
    terrainBaseCanvas = bakeTerrain(false);
    terrainPortalCanvas = bakeTerrain(true);
    ready = true;
    resetScenario();
    wireControls();
    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(function () { cb(Date.now()); }, 20); };
    raf(loop);
  }

  function loadAll() {
    var i, item, img;
    for (i = 0; i < ASSETS.length; i++) {
      item = ASSETS[i];
      img = new Image();
      (function (k, el) {
        el.onload = function () {
          imgs[k] = el;
          loaded++;
          if (loaded >= ASSETS.length) {
            onLoaded();
          }
        };
        el.onerror = function () {
          loaded++;
          if (loaded >= ASSETS.length) {
            onLoaded();
          }
        };
      })(item.key, img);
      img.src = item.src;
    }
  }

  loadAll();
})();
