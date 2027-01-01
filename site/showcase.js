/* ==========================================================================
   WormBench Mods Interactive 50 Hz Canvas Showcase (ES5, Win7-safe)
   Renders an inverted-trapezium WA Jungle terrain platform (real WA rock
   texture + top grass & bottom ceiling fringes) with 6 interactive presets:
     1. Saw (z-plane behind terrain, 2 non-electric variations)
     2. Portal Gun (center wall + orange/blue portals, multi-glow alpha blend,
        authentic portal_velocity rules, 3 variations)
     3. Helicopter (flies/hovers around island, then dashes away with airflow
        streamlines, 2 variations)
     4. Keeper Bee (kidnaps walking worm upward OR explodes with WA elipse50,
        circle50 & comic POW/BAM! launching worm sideways, 2 variations)
     5. Sentry Gun (left-side sentry detects walking worm on right, tracks &
        guns it down with muzzle flare, brass casings & uzihit sparks, 2 variations)
     6. EMP (worm encounters armed mines + sentry, pops expanding EMPFlash
        glow circle matching emp_limited.lua, disables all & walks past, 2 variations)
     7. Trampoline (worm falls from above onto bouncy trampoline pads and launches
        high across the island, 2 variations)
     8. Gravity Gun (worm kidnaps another worm, walks around and blasts it off;
        or grabs a mine, triggers it, shoots it into an enemy and walks back off)
     9. Bowling Ball (hill island: worm on summit smoothly loops dropping heavy
        bowling balls down the slope to knock off a respawning worm & mine)
   Uses authentic WA worm sprite sheets with 2x Fast Walk wwalk inchworm
   stepping, pingpong wbrth1 idle breathing, and wfly1/wfly2/wfly3 track anim.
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

  var JUNGLE_BASE = 'assets/christmas/';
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
    { key: 'sentry_base', src: SHOW_BASE + 'sentry_base.png' },
    { key: 'sentry_gun', src: SHOW_BASE + 'sentry_gun.png' },
    { key: 'sentry_flare', src: SHOW_BASE + 'sentry_flare.png' },
    { key: 'sentry_light', src: SHOW_BASE + 'sentry_light.png' },
    { key: 'sentry_casing', src: SHOW_BASE + 'sentry_casing.png' },
    { key: 'emp_flash', src: SHOW_BASE + 'emp_flash.png' },
    { key: 'mineoff', src: SHOW_BASE + 'mineoff.png' },
    { key: 'mineon', src: SHOW_BASE + 'mineon.png' },
    { key: 'uzihit', src: SHOW_BASE + 'uzihit.png' },
    { key: 'wselbak', src: SHOW_BASE + 'wselbak.png' },
    { key: 'tramp', src: SHOW_BASE + 'tramp.png' },
    { key: 'jumptramp', src: SHOW_BASE + 'jumptramp.png' },
    { key: 'gg_aim1', src: SHOW_BASE + 'gg_aim1.png' },
    { key: 'gg_aim2', src: SHOW_BASE + 'gg_aim2.png' },
    { key: 'bowling_ball', src: SHOW_BASE + 'bowling_ball.png' },
    { key: 'wbblnk', src: SHOW_BASE + 'wbblnk.png' },
    { key: 'wbrth1', src: SHOW_BASE + 'wbrth1.png' },
    { key: 'wwalk', src: SHOW_BASE + 'wwalk.png' },
    { key: 'wjump', src: SHOW_BASE + 'wjump.png' },
    { key: 'wflyup', src: SHOW_BASE + 'wflyup.png' },
    { key: 'wflylnk', src: SHOW_BASE + 'wflylnk.png' },
    { key: 'wflydn', src: SHOW_BASE + 'wflydn.png' },
    { key: 'wfly1', src: SHOW_BASE + 'wfly1.png' },
    { key: 'wfly2', src: SHOW_BASE + 'wfly2.png' },
    { key: 'wfly3', src: SHOW_BASE + 'wfly3.png' },
    { key: 'wdie', src: SHOW_BASE + 'wdie.png' },
    { key: 'wdrown', src: SHOW_BASE + 'wdrown.png' },
    { key: 'wsurlnk', src: SHOW_BASE + 'wsurlnk.png' },
    { key: 'wsurndr', src: SHOW_BASE + 'wsurndr.png' },
    { key: 'wbazlnk', src: SHOW_BASE + 'wbazlnk.png' },
    { key: 'wbaz', src: SHOW_BASE + 'wbaz.png' },
    { key: 'missile', src: SHOW_BASE + 'missile.png' },
    { key: 'wgrnlnk', src: SHOW_BASE + 'wgrnlnk.png' },
    { key: 'wthrgrn', src: SHOW_BASE + 'wthrgrn.png' },
    { key: 'wthrow', src: SHOW_BASE + 'wthrow.png' },
    { key: 'wthrbak', src: SHOW_BASE + 'wthrbak.png' },
    { key: 'water_drum', src: SHOW_BASE + 'water_drum.png' },
    { key: 'water_wave', src: SHOW_BASE + 'water_wave.png' },
    { key: 'water_glob', src: SHOW_BASE + 'water_glob.png' },
    { key: 'water_bubble', src: SHOW_BASE + 'water_bubble.png' },
    { key: 'swim_swim', src: SHOW_BASE + 'swim_swim.png' },
    { key: 'swim_float', src: SHOW_BASE + 'swim_float.png' },
    { key: 'swim_ring', src: SHOW_BASE + 'swim_ring.png' },
    { key: 'zone_mote', src: SHOW_BASE + 'zone_mote.png' },
    { key: 'king_blue', src: SHOW_BASE + 'king_blue.png' },
    { key: 'king_cracks', src: SHOW_BASE + 'king_cracks.png' },
    { key: 'king_glow', src: SHOW_BASE + 'king_glow.png' },
    { key: 'wjetfly1', src: SHOW_BASE + 'wjetfly1.png' },
    { key: 'wjetfly2', src: SHOW_BASE + 'wjetfly2.png' },
    { key: 'wjetflmd', src: SHOW_BASE + 'wjetflmd.png' },
    { key: 'wjetflmb', src: SHOW_BASE + 'wjetflmb.png' }
  ];

  var MOD_ORDER = [
    'saw', 'portal', 'heli', 'bee', 'sentry', 'emp', 'trampoline', 'gravity_gun', 'bowling_ball',
    'respawn_zone', 'water_zone', 'wind_zone', 'low_gravity_zone', 'kill_the_king'
  ];

  var imgs = {};
  var glowCanvases = {
    orange: [],
    blue: [],
    gold: []
  };
  var tintedSentryGuns = {
    red: null,
    blue: null
  };
  var tintedEmpCyan = null;
  var tintedWaterDrum = null;
  var tintedWaterWave = null;
  var tintedWaterGlob = null;
  var tintedWaterBubble = null;
  var tintedMoteBlue = null;
  var tintedMoteGreen = null;
  var tintedKingGlow = null;
  var loaded = 0;
  var ready = false;

  /* ---- Platform geometry (inverted trapezium island in WA pixels) ---- */
  var PLAT_Y = 236;          // Graphical rock surface Y (top grass cap extends above this)
  var FLOOR_Y = PLAT_Y - 7;  // Physical walking/object floor 7px above rock line (Christmas snow height)
  var PLAT_LEFT = 86;        // Top-left edge X
  var PLAT_RIGHT = 634;      // Top-right edge X
  var PLAT_BOT_Y = 312;      // Bottom rock keel Y (leaves room for hanging ceiling fringe)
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
  var terrainHillCanvas = null;
  var terrainPitCanvas = null;
  var terrainPitWideCanvas = null;

  /* Hill profile for Bowling Ball preset (smooth cosine dome atop the island) */
  var HILL_PEAK_H = 108;
  function hillRockY(x) {
    var halfW = PLAT_RIGHT - CENTER_X;
    var u = Math.abs(x - CENTER_X) / halfW;
    if (u > 1) u = 1;
    var bell = 0.5 * (1 + Math.cos(Math.PI * u));
    return PLAT_Y - HILL_PEAK_H * bell;
  }

  function hillFloorY(x) {
    return hillRockY(x) - 7;
  }

  /* Concave basin profile for Water Zone preset (small pit for barrel/balloon, wide pool for swim suit) */
  var PIT_SMALL_LEFT = 242;
  var PIT_SMALL_RIGHT = 478;
  var PIT_WIDE_LEFT = 196;
  var PIT_WIDE_RIGHT = 536;
  var PIT_LEFT = PIT_SMALL_LEFT;
  var PIT_RIGHT = PIT_SMALL_RIGHT;
  var PIT_DEPTH = 56;
  function pitRockY(x) {
    if (x <= PIT_LEFT || x >= PIT_RIGHT) return PLAT_Y;
    var u = (x - PIT_LEFT) / (PIT_RIGHT - PIT_LEFT);
    var bowl = Math.pow(Math.sin(Math.PI * u), 1.35);
    return PLAT_Y + PIT_DEPTH * bowl;
  }

  function pitFloorY(x) {
    return pitRockY(x) - 7;
  }

  /* ---- Offscreen sprite tinting helpers ---- */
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
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = lum;
    }
    gctx.putImageData(id, 0, 0);
    return c;
  }

  function bakeMultiplyTint(srcImg, tr, tg, tb) {
    var sw = srcImg.width;
    var sh = srcImg.height;
    var c = document.createElement('canvas');
    c.width = sw;
    c.height = sh;
    var tctx = c.getContext('2d');
    tctx.drawImage(srcImg, 0, 0);
    var id = tctx.getImageData(0, 0, sw, sh);
    var d = id.data;
    var i;
    for (i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      d[i] = (d[i] * tr) >> 8;
      d[i + 1] = (d[i + 1] * tg) >> 8;
      d[i + 2] = (d[i + 2] * tb) >> 8;
    }
    tctx.putImageData(id, 0, 0);
    return c;
  }

  function bakeAllTints() {
    if (imgs.lightning_glow) {
      var src = imgs.lightning_glow;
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
      glowCanvases.gold = [
        bakeTintedGlow(src, 255, 245, 90),
        bakeTintedGlow(src, 255, 200, 25),
        bakeTintedGlow(src, 240, 130, 18),
        bakeTintedGlow(src, 210, 75, 12)
      ];
    }
    if (imgs.sentry_gun) {
      // Matches sentry_gun.lua TEAM_TINT: Red 0xFF6447, Blue 0x4764FF
      tintedSentryGuns.red = bakeMultiplyTint(imgs.sentry_gun, 255, 115, 92);
      tintedSentryGuns.blue = bakeMultiplyTint(imgs.sentry_gun, 92, 130, 255);
    }
    if (imgs.emp_flash) {
      // Slight crisp electric blue-white tint matching emp_limited.lua 0xD7D7D7 + sky contrast
      tintedEmpCyan = bakeMultiplyTint(imgs.emp_flash, 175, 225, 255);
    }
    if (imgs.water_drum) {
      // wf-lib/px/lib/oil_drums.lua: icy body sheet shifted to deep blue tint = 0x5872FF
      tintedWaterDrum = bakeMultiplyTint(imgs.water_drum, 0x58, 0x72, 0xFF);
    }
    if (imgs.water_wave) {
      tintedWaterWave = bakeMultiplyTint(imgs.water_wave, 0x83, 0x8F, 0xFF);
    }
    if (imgs.water_glob) {
      tintedWaterGlob = bakeMultiplyTint(imgs.water_glob, 0x44, 0x9C, 0xFF);
    }
    if (imgs.water_bubble) {
      tintedWaterBubble = bakeMultiplyTint(imgs.water_bubble, 0xD8, 0xF0, 0xFF);
    }
    if (imgs.zone_mote) {
      tintedMoteBlue = bakeTintedGlow(imgs.zone_mote, 0x9C, 0xC4, 0xFF);
      tintedMoteGreen = bakeTintedGlow(imgs.zone_mote, 0x3C, 0xE0, 0x64);
    }
    if (imgs.king_glow) {
      // wf-lib/px/lib/king.lua: GLOW_RGB = 0xFFC832
      tintedKingGlow = bakeTintedGlow(imgs.king_glow, 0xFF, 0xC8, 0x32);
    }
  }

  /* ---- Grass & Ceiling Fringe analysis + WA terrain baker ---- */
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

    var topFirst = [];
    var topLast = [];
    var botFirst = [];
    var botLast = [];
    var x, top, bot;

    // Left 64px = top grass cap; Right 64px (x = 64..127) = bottom ceiling fringe!
    for (x = 0; x < 64; x++) {
      top = 0;
      while (top < gh && !isOpaque(x, top)) top++;
      bot = gh - 1;
      while (bot >= 0 && !isOpaque(x, bot)) bot--;
      topFirst.push(top < gh ? top : 0);
      topLast.push(bot >= 0 ? bot : 0);

      var bx = x + 64;
      top = 0;
      while (top < gh && !isOpaque(bx, top)) top++;
      bot = gh - 1;
      while (bot >= 0 && !isOpaque(bx, bot)) bot--;
      botFirst.push(top < gh ? top : 0);
      botLast.push(bot >= 0 ? bot : 0);
    }

    return {
      width: gw,
      height: gh,
      data: data,
      topFirst: topFirst,
      topLast: topLast,
      botFirst: botFirst,
      botLast: botLast
    };
  }

  function bakeTerrain(shape) {
    var mask = new Uint8Array(W * H);
    var x, y;

    // 1. Inverted trapezium island underside (shared across flat, portal, hill, and pit presets)
    var botLimit = shape === 'pit' ? PLAT_BOT_Y + 14 : PLAT_BOT_Y;
    for (y = PLAT_Y; y <= botLimit + 6; y++) {
      var t = (y - PLAT_Y) / (botLimit - PLAT_Y);
      if (t < 0) t = 0;
      if (t > 1.2) continue;
      var easeT = t < 1 ? Math.pow(t, 1.35) : 1;
      var lx = PLAT_LEFT + (PLAT_BOT_LEFT - PLAT_LEFT) * easeT + Math.sin(y * 0.085) * 2.5;
      var rx = PLAT_RIGHT - (PLAT_RIGHT - PLAT_BOT_RIGHT) * easeT + Math.sin(y * 0.078 + 1.4) * 2.5;
      for (x = Math.floor(lx); x <= Math.ceil(rx); x++) {
        if (x < 0 || x >= W) continue;
        var botRipple = Math.sin(x * 0.038 + 0.6) * 3.5 + Math.sin(x * 0.095) * 1.8;
        if (y <= botLimit + botRipple) {
          mask[y * W + x] = 1;
        }
      }
    }

    // 2. Optional center wall (Portal Gun), grassy hill (Bowling Ball), or concave basin (Water Zone)
    if (shape === 'portal') {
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
    } else if (shape === 'hill') {
      for (x = PLAT_LEFT; x <= PLAT_RIGHT; x++) {
        var topY = Math.round(hillRockY(x));
        for (y = topY; y <= PLAT_Y + 2; y++) {
          if (y >= 0 && y < H) {
            mask[y * W + x] = 1;
          }
        }
      }
    } else if (shape === 'pit') {
      for (x = PIT_LEFT; x <= PIT_RIGHT; x++) {
        var pitY = Math.round(pitRockY(x));
        for (y = PLAT_Y; y < pitY; y++) {
          if (y >= 0 && y < H) {
            mask[y * W + x] = 0;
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

    // Apply authentic WA Jungle top grass AND bottom ceiling sprites from grass.png
    var g = analyzeGrass(imgs.grass);
    var gw = g.width;
    var gd = g.data;
    var gy, si2, di2, a, ia;

    for (x = 0; x < W; x++) {
      var gxTop = x & 63;
      var gxBot = 64 + (x & 63);
      var prevSolid = 0;
      for (y = 0; y < H; y++) {
        var solid = mask[y * W + x];
        // Air -> Solid transition (top surface): WA top grass cap (x = 0..63)
        if (solid && !prevSolid) {
          var tFirst = g.topFirst[gxTop];
          var tLast = g.topLast[gxTop];
          var tSpan = tLast - tFirst;
          for (gy = tFirst; gy <= tLast; gy++) {
            var dy = y + (gy - tFirst) - Math.floor(tSpan * 0.45);
            if (dy < 0 || dy >= H) continue;
            si2 = (gy * gw + gxTop) * 4;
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
        // Solid -> Air transition (bottom keel & angled underside): WA ceiling sprite (x = 64..127)
        if (!solid && prevSolid) {
          var bFirst = g.botFirst[gxTop];
          var bLast = g.botLast[gxTop];
          var bSpan = bLast - bFirst;
          for (gy = bFirst; gy <= bLast; gy++) {
            var dy2 = y + (gy - bFirst) - Math.floor(bSpan * 0.52);
            if (dy2 < 0 || dy2 >= H) continue;
            si2 = (gy * gw + gxBot) * 4;
            a = gd[si2 + 3];
            if (a < 16) continue;
            di2 = (dy2 * W + x) * 4;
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

  var PORTAL_VARIATIONS = [
    {
      name: 'low_to_high',
      leftColor: 1,
      rightColor: 2,
      leftY: 182,
      rightY: 134,
      walkStartX: 124,
      jumpAtX: 274,
      jumpVx: 2.65,
      jumpVy: -4.25
    },
    {
      name: 'high_to_low',
      leftColor: 2,
      rightColor: 1,
      leftY: 144,
      rightY: 184,
      walkStartX: 120,
      jumpAtX: 264,
      jumpVx: 2.65,
      jumpVy: -5.8
    },
    {
      name: 'wall_to_ground',
      leftColor: 1,
      rightColor: 2,
      leftY: 170,
      rightX: 456,
      rightY: FLOOR_Y + 2,
      rightAngle: Math.PI / 2,
      rightOnGround: true,
      walkStartX: 126,
      jumpAtX: 270,
      jumpVx: 2.8,
      jumpVy: -4.85
    }
  ];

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

  // Sentry Gun on left detects walking worm from right and guns it down to oblivion, fading on the right
  var SENTRY_VARIATIONS = [
    {
      name: 'red_gun_down',
      team: 'red',
      sentryX: 188,
      walkStartX: 596,
      detectAtX: 505,
      wormHop: false,
      shotEvery: 4,
      pushVx: 1.55,
      pushVy: -2.2
    },
    {
      name: 'blue_midair_shred',
      team: 'blue',
      sentryX: 222,
      walkStartX: 596,
      detectAtX: 520,
      wormHop: true,
      hopAtX: 468,
      shotEvery: 4,
      pushVx: 1.7,
      pushVy: -2.5
    }
  ];

  // EMP: worm approaches armed mines & sentry, pops expanding EMPFlash circle, disables all & walks right past!
  var EMP_VARIATIONS = [
    {
      name: 'left_to_right',
      walkFacing: 1,
      walkStartX: 122,
      empAtX: 228,
      exitX: PLAT_RIGHT - 16,
      sentryTeam: 'red',
      sentryX: 495,
      sentrySide: -1,
      mines: [328, 398]
    },
    {
      name: 'right_to_left',
      walkFacing: -1,
      walkStartX: 596,
      empAtX: 490,
      exitX: PLAT_LEFT + 16,
      sentryTeam: 'blue',
      sentryX: 225,
      sentrySide: 1,
      mines: [406, 344, 294]
    }
  ];

  // Trampoline: worm falls from above onto bouncy pad(s) and springs across the platform (trampoline.lua)
  var TRAMPOLINE_VARIATIONS = [
    {
      name: 'single_bounce_right',
      trampolines: [310],
      startX: 292,
      startY: -22,
      startVx: 0.2,
      startVy: 1.4,
      facing: 1,
      bounceVx: 3.0,
      bounceBaseVy: 7.0
    },
    {
      name: 'double_bounce_chain',
      trampolines: [230, 435],
      startX: 214,
      startY: -22,
      startVx: 0.25,
      startVy: 1.6,
      facing: 1,
      bounceVx: 3.0,
      bounceBaseVy: 7.0
    }
  ];

  // Gravity Gun: Var 1 kidnaps enemy worm, walks around & shoots it off; Var 2 grabs & triggers mine, blows up enemy & retreats!
  var GRAVITY_GUN_VARIATIONS = [
    {
      name: 'worm_kidnap_throw',
      mode: 'worm',
      walkStartX: 124,
      grabAtX: 256,
      victimX: 438,
      carryStops: [368, 296, 348],
      throwVx: 9.2,
      throwVy: -4.2
    },
    {
      name: 'mine_snipe_retreat',
      mode: 'mine',
      walkStartX: 124,
      grabAtX: 212,
      mineX: 304,
      shootAtX: 262,
      victimX: 530,
      throwVx: 7.9,
      throwVy: -2.25
    }
  ];

  // Bowling Ball: hill island, worm on summit drops heavy ball rolling down into enemy worm & mine, looping smoothly
  var BOWLING_VARIATIONS = [
    {
      name: 'roll_right',
      dir: 1,
      victimX: 470,
      mineX: 550
    },
    {
      name: 'roll_left',
      dir: -1,
      victimX: 250,
      mineX: 170
    }
  ];

  // Respawn Zone (respawn.lua + zone_glow.lua): elevated girder in glowing green zone, worm jumps off, plays wdie, explodes & respawns
  var RESPAWN_VARIATIONS = [
    {
      name: 'bazooka_respawn',
      kind: 'bazooka',
      girderX1: 236,
      girderX2: 322,
      girderY: 118,
      zoneX1: 220,
      zoneY1: 62,
      zoneX2: 338,
      zoneY2: 140,
      spawnX: 278,
      facing: 1,
      targetX: 162,
      attackerX: 468,
      attackerFacing: -1,
      shotVx: -7.8,
      shotVy: -4.4
    },
    {
      name: 'fall_damage_respawn',
      kind: 'fall',
      girderX1: 448,
      girderX2: 534,
      girderY: 96,
      zoneX1: 432,
      zoneY1: 40,
      zoneX2: 550,
      zoneY2: 118,
      spawnX: 498,
      facing: -1,
      jumpVx: -2.2,
      jumpVy: -2.8
    }
  ];

  // Water Zone (wf-lib/water_zones + wf-lib/px oil_drums + swim_suit): 3 variations in concave pit
  var WATER_ZONE_VARIATIONS = [
    { name: 'barrel_drown', kind: 'barrel_drown' },
    { name: 'swim_suit', kind: 'swim_suit' },
    { name: 'balloon_enemy', kind: 'balloon_enemy' }
  ];

  // Wind Zone (map_zones.lua): Var 1 Helicopter headwind, Var 2 WA Jetpack worm headwind
  var WIND_ZONE_VARIATIONS = [
    {
      name: 'heli_headwind',
      kind: 'heli',
      zoneX1: 226,
      zoneY1: 34,
      zoneX2: 514,
      zoneY2: 214,
      dx: -1,
      dy: 0,
      push: 0.78,
      startX: -48,
      startY: 122,
      facing: 1,
      baseVx: 4.35,
      exitX: W + 64
    },
    {
      name: 'jetpack_headwind',
      kind: 'jetpack',
      zoneX1: 226,
      zoneY1: 34,
      zoneX2: 514,
      zoneY2: 214,
      dx: -1,
      dy: 0,
      push: 0.72,
      startX: 146,
      startY: FLOOR_Y,
      facing: 1,
      exitX: 576
    }
  ];

  // Low Gravity Zone (map_zones.lua): blue translucent field with rising motes, worm floats high then drops at full WA gravity
  var LOW_GRAV_VARIATIONS = [
    {
      name: 'arc_right',
      zoneX1: 212,
      zoneY1: 26,
      zoneX2: 432,
      zoneY2: 229,
      keep: 0.24,
      startX: 146,
      jumpAtX: 196,
      facing: 1,
      jumpVx: 2.35,
      jumpVy: -4.95
    },
    {
      name: 'arc_left',
      zoneX1: 288,
      zoneY1: 26,
      zoneX2: 508,
      zoneY2: 229,
      keep: 0.24,
      startX: 574,
      jumpAtX: 524,
      facing: -1,
      jumpVx: -2.35,
      jumpVy: -4.95
    }
  ];

  // Kill the King (auto_ktk.lua): attacker bazookas the Big King, 3 enemy defenders surrender (wsurlnk -> wsurndr)
  var KTK_VARIATIONS = [
    {
      name: 'bazooka_left',
      attackerX: 148,
      attackerFacing: 1,
      kingX: 418,
      kingFacing: -1,
      defenders: [474, 518, 562],
      shotVx: 8.6,
      shotVy: -3.55
    },
    {
      name: 'bazooka_right',
      attackerX: 572,
      attackerFacing: -1,
      kingX: 302,
      kingFacing: 1,
      defenders: [246, 202, 158],
      shotVx: -8.6,
      shotVy: -3.55
    }
  ];

  function variationsFor(mode) {
    if (mode === 'saw') return SAW_VARIATIONS;
    if (mode === 'portal') return PORTAL_VARIATIONS;
    if (mode === 'heli') return HELI_VARIATIONS;
    if (mode === 'bee') return BEE_VARIATIONS;
    if (mode === 'sentry') return SENTRY_VARIATIONS;
    if (mode === 'emp') return EMP_VARIATIONS;
    if (mode === 'trampoline') return TRAMPOLINE_VARIATIONS;
    if (mode === 'gravity_gun') return GRAVITY_GUN_VARIATIONS;
    if (mode === 'bowling_ball') return BOWLING_VARIATIONS;
    if (mode === 'respawn_zone') return RESPAWN_VARIATIONS;
    if (mode === 'water_zone') return WATER_ZONE_VARIATIONS;
    if (mode === 'wind_zone') return WIND_ZONE_VARIATIONS;
    if (mode === 'low_gravity_zone') return LOW_GRAV_VARIATIONS;
    return KTK_VARIATIONS;
  }

  /* ---- Runtime showcase state ---- */
  var state = {
    mode: 'saw',        // 'saw' | 'portal' | 'heli' | 'bee' | 'sentry' | 'emp' | 'trampoline' | 'gravity_gun'
    autoCycle: true,
    varIndex: 0,
    tick: 0,
    pauseTicks: 0,
    saw: {
      x: CENTER_X,
      y: FLOOR_Y + 4,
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
      leftAngle: 0,
      rightAngle: 0,
      rightOnGround: false,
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
      phase: 'patrol',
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
      phase: 'hover',
      carrying: false
    },
    sentry: {
      active: false,
      x: 188,
      y: FLOOR_Y + 2,
      team: 'red',
      side: 1,          // +1 facing right (idle=90), -1 facing left (idle=270)
      angle: 90,        // turret.lua convention: 0=down, 90=right, 180=up, 270=left
      idle: 90,
      sweepDir: 1,
      phase: 'idle',    // 'idle' | 'lock' | 'firing' | 'disabled'
      lockTicks: 0,
      cooldown: 0,
      anim: 0,
      flareTicks: 0,
      disabled: false
    },
    emp: {
      active: false,
      x: 0,
      y: 0,
      age: 0,
      triggered: false
    },
    mines: [],          // { x, y, vx, vy, disabled, armed, flying, blinkOffset }
    trampolines: [],    // { x, y, jumpTicks, lift, cooldown }
    gg: {
      active: false,
      showGun: false,
      aimDeg: 0,        // degrees from +X (0=right, 180=left, negative=up)
      openClaws: false,
      stage: 'walk_in', // 'walk_in' | 'suck' | 'carry' | 'turn_up' | 'arm' | 'throw' | 'retreat' | 'done'
      stageTick: 0,
      carryStep: 0,
      turnTargetFacing: 1,
      turnStep: 'up',   // 'up' | 'hold' | 'down'
      turnHoldTicks: 0,
      turnNextStage: 'carry',
      holding: false,
      heldKind: null,   // 'worm' | 'mine'
      throwFlash: 0
    },
    bowl: {
      active: false,
      stage: 'idle_wait', // 'idle_wait' | 'windup' | 'roll' | 'respawn'
      stageTick: 0,
      throwsDone: 0,
      ball: {
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        rot: 0
      }
    },
    victim: {
      active: false,
      phase: 'idle',    // 'idle' | 'pulled' | 'held' | 'hurt_fly' | 'done'
      x: 440,
      y: FLOOR_Y,
      vx: 0,
      vy: 0,
      facing: -1,
      alpha: 1
    },
    casings: [],        // { x, y, vx, vy, age }
    hitFlashes: [],     // { x, y, age }
    explosion: {
      active: false,
      x: 0,
      y: 0,
      tick: 0
    },
    respawn: {
      active: false,
      kind: 'bazooka',
      stage: 'aim_in',
      stageTick: 0,
      flashTick: -999,
      girderX1: 186,
      girderX2: 272,
      girderY: 124,
      zoneX1: 170,
      zoneY1: 68,
      zoneX2: 288,
      zoneY2: 146,
      spawnX: 222,
      respawnAlpha: 1,
      attacker: { active: false, x: 556, y: FLOOR_Y, facing: -1, phase: 'idle', tick: 0, aimFrame: 16 },
      missile: { active: false, x: 0, y: 0, vx: 0, vy: 0 }
    },
    waterZone: {
      active: false,
      kind: 'barrel_drown',
      stage: 'intro',
      stageTick: 0,
      levelY: FLOOR_Y + PIT_DEPTH,
      targetY: FLOOR_Y + 8,
      wavePhase: 0,
      barrel: { active: false, x: 264, y: FLOOR_Y },
      proj: { active: false, kind: 'grenade', x: 0, y: 0, vx: 0, vy: 0, rot: 0 },
      throwPhase: 'none', // 'none' | 'aim' | 'throw' | 'back'
      throwTick: 0,
      throwAimFrame: 22,
      globs: [],
      bubbles: [],
      swimSuit: false,
      swimPhase: 0,
      swimMode: 'float',
      settledTicks: 0,
      wormBreath: 0,
      victimBreath: 0,
      drownTick: 0,
      victimDrownTick: 0
    },
    windZone: {
      active: false,
      kind: 'heli',
      zoneX1: 226,
      zoneY1: 34,
      zoneX2: 514,
      zoneY2: 214,
      dx: -1,
      dy: 0,
      push: 0.78,
      inZoneTicks: 0,
      jet: { active: false, thrustUp: false, thrustHoriz: false, stage: 'takeoff', tick: 0 }
    },
    lowGrav: {
      active: false,
      zoneX1: 212,
      zoneY1: 26,
      zoneX2: 432,
      zoneY2: 229,
      keep: 0.24,
      inZone: false,
      wasInZone: false
    },
    ktk: {
      active: false,
      stage: 'aim_in',
      stageTick: 0,
      aimFrame: 16,
      king: { active: false, x: 418, y: FLOOR_Y, facing: -1 },
      missile: { active: false, x: 0, y: 0, vx: 0, vy: 0 },
      defenders: []
    },
    worm: {
      visible: true,
      phase: 'walk',
      x: 590,
      y: FLOOR_Y,
      vx: 0,
      vy: 0,
      facing: -1,
      walkStartX: 590,
      walkPhase: 0,
      prepTick: 0,
      lnkTick: -1,
      flySheetTick: 0,
      dieTick: 0,
      alpha: 1,
      teleported: false,
      hopped: false,
      hitCount: 0,
      bounces: 0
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
      spawnSpark(x, y, Math.cos(a) * sp - 1.4, Math.sin(a) * sp - 2.0, Math.floor(rand(175, 235)), Math.floor(rand(16, 36)), 22, Math.floor(rand(20, 42)), rand(2.5, 5.0), 0.16);
    }
    for (i = 0; i < 8; i++) {
      a = rand(0, Math.PI * 2);
      sp = rand(2.4, 6.6);
      spawnSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 1.0, 255, 240, 195, Math.floor(rand(10, 18)), rand(2, 3.6), 0.06);
    }
  }

  function spawnSmokePuff(x, y, vx, vy, shade, life, startSize, endSize, alpha) {
    if (state.particles.length > 220) return;
    state.particles.push({
      kind: 'smoke',
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      shade: shade,
      age: 0,
      life: life,
      startSize: startSize,
      endSize: endSize,
      drag: 0.94,
      gravity: -0.025,
      randomness: 0.08,
      alpha: alpha
    });
  }

  function spawnSentryImpactFX(x, y) {
    var i;
    // Worm blood droplets pushed along bullet momentum
    for (i = 0; i < 7; i++) {
      spawnSpark(
        x + rand(-4, 4),
        y + rand(-4, 4),
        rand(0.4, 4.2),
        rand(-3.6, 0.8),
        Math.floor(rand(185, 240)),
        Math.floor(rand(16, 34)),
        20,
        Math.floor(rand(16, 30)),
        rand(2.2, 4.2),
        0.16
      );
    }
    // Soft grey-white bullet impact smoke puffs
    for (i = 0; i < 4; i++) {
      spawnSmokePuff(
        x + rand(-6, 6),
        y + rand(-6, 4),
        rand(-0.6, 1.4),
        rand(-1.1, -0.35),
        Math.floor(rand(205, 242)),
        Math.floor(rand(18, 28)),
        rand(4.0, 6.5),
        rand(13.0, 19.0),
        rand(0.55, 0.76)
      );
    }
    // Quick bright impact sparks
    for (i = 0; i < 3; i++) {
      spawnSpark(
        x + rand(-3, 3),
        y + rand(-3, 3),
        rand(-1.8, 3.0),
        rand(-2.6, 0.6),
        255,
        240,
        175,
        Math.floor(rand(8, 14)),
        rand(1.8, 3.0),
        0.08
      );
    }
  }

  function spawnEmpShortSparks(x, y) {
    var i, a, sp;
    for (i = 0; i < 9; i++) {
      a = rand(0, Math.PI * 2);
      sp = rand(1.0, 3.4);
      spawnSpark(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 0.8, 155, 225, 255, Math.floor(rand(12, 24)), rand(2, 3.6), 0.1);
    }
  }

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

  function spawnGravityThrowTrail(x, y, dx, dy, dist) {
    var steps = Math.max(4, Math.floor(dist / 12));
    var i, px, py, t;
    for (i = 1; i <= steps; i++) {
      t = i / steps;
      px = x + dx * i * 12;
      py = y + dy * i * 12;
      spawnGlowParticle(
        px + (i % 2 === 0 ? rand(-10, 10) : 0),
        py + (i % 2 === 0 ? rand(-10, 10) : 0),
        dx * rand(0.4, 1.4),
        dy * rand(0.4, 1.4),
        3,
        i % 2 === 0 ? 0 : 1,
        Math.floor(rand(18, 30)),
        48 * (1 - t * 0.5),
        4,
        0.16,
        0,
        0.35,
        0.92 * (1 - t * 0.55)
      );
    }
  }

  function spawnBowlingHitFX(x, y, dir, isMine) {
    var i;
    for (i = 0; i < (isMine ? 8 : 10); i++) {
      spawnSpark(
        x + rand(-4, 4),
        y + rand(-4, 4),
        dir * rand(1.0, 4.8) + rand(-0.8, 0.8),
        rand(-4.2, -0.4),
        isMine ? 255 : Math.floor(rand(220, 255)),
        isMine ? Math.floor(rand(190, 235)) : Math.floor(rand(215, 240)),
        isMine ? 110 : 185,
        Math.floor(rand(12, 22)),
        rand(2.0, 3.8),
        0.14
      );
    }
    for (i = 0; i < 3; i++) {
      spawnSmokePuff(
        x + rand(-6, 6),
        y + rand(-4, 4),
        dir * rand(0.2, 1.4),
        rand(-1.2, -0.3),
        Math.floor(rand(210, 240)),
        Math.floor(rand(16, 24)),
        rand(4.5, 7.0),
        rand(13.0, 18.0),
        0.55
      );
    }
  }

  function pingpongFrame(tick, stepTicks, frameCount) {
    var span = frameCount - 1;
    if (span <= 0) return 0;
    var p = Math.floor(tick / stepTicks) % (span * 2);
    return p < frameCount ? p : (span * 2 - p);
  }

  function turnTowardDeg(from, to, step) {
    var d = ((to - from + 540) % 360) - 180;
    if (d > step) d = step;
    else if (d < -step) d = -step;
    return (from + d + 360) % 360;
  }

  function turretAngleTo(ax, ay, tx, ty) {
    var deg = Math.atan2(tx - ax, ty - ay) * (180 / Math.PI);
    if (deg < 0) deg += 360;
    return deg;
  }

  function resetScenario() {
    state.particles = [];
    state.casings = [];
    state.hitFlashes = [];
    state.mines = [];
    state.trampolines = [];
    state.pauseTicks = 0;
    state.heli.active = false;
    state.bee.active = false;
    state.bee.carrying = false;
    state.sentry.active = false;
    state.emp.active = false;
    state.emp.age = 0;
    state.emp.triggered = false;
    state.gg.active = false;
    state.gg.showGun = false;
    state.gg.openClaws = false;
    state.gg.holding = false;
    state.gg.heldKind = null;
    state.gg.throwFlash = 0;
    state.bowl.active = false;
    state.bowl.ball.active = false;
    state.victim.active = false;
    state.explosion.active = false;
    state.explosion.tick = 0;
    state.respawn.active = false;
    state.waterZone.active = false;
    state.waterZone.globs = [];
    state.waterZone.bubbles = [];
    state.waterZone.proj.active = false;
    state.waterZone.barrel.active = false;
    state.waterZone.swimSuit = false;
    state.windZone.active = false;
    state.lowGrav.active = false;
    state.ktk.active = false;
    state.ktk.king.active = false;
    state.ktk.missile.active = false;
    state.ktk.defenders = [];

    var w = state.worm;
    w.visible = true;
    w.alpha = 1;
    w.prepTick = 0;
    w.lnkTick = -1;
    w.flySheetTick = 0;
    w.dieTick = 0;
    w.walkPhase = 0;
    w.teleported = false;
    w.hopped = false;
    w.hitCount = 0;
    w.bounces = 0;

    if (state.mode === 'saw') {
      var sv = SAW_VARIATIONS[state.varIndex % SAW_VARIATIONS.length];
      state.saw.size = sv.sawSize;
      state.saw.bloodLevel = 0;
      state.saw.rotSpeed = 0.11;

      w.phase = 'walk';
      w.facing = -1;
      w.walkStartX = sv.walkStartX;
      w.x = sv.walkStartX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'portal') {
      var pv = PORTAL_VARIATIONS[state.varIndex % PORTAL_VARIATIONS.length];
      state.portal.leftX = CENTER_X - WALL_HALF_W - 2;
      state.portal.rightX = pv.rightX !== undefined ? pv.rightX : (CENTER_X + WALL_HALF_W + 2);
      state.portal.leftY = pv.leftY;
      state.portal.rightY = pv.rightY;
      state.portal.leftAngle = pv.leftAngle || 0;
      state.portal.rightAngle = pv.rightAngle || 0;
      state.portal.rightOnGround = !!pv.rightOnGround;
      state.portal.leftColor = pv.leftColor;
      state.portal.rightColor = pv.rightColor;
      state.portal.entryFlash = 0;
      state.portal.exitFlash = 0;

      w.phase = 'walk';
      w.facing = 1;
      w.walkStartX = pv.walkStartX;
      w.x = pv.walkStartX;
      w.y = FLOOR_Y;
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
      w.y = FLOOR_Y;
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
    } else if (state.mode === 'sentry') {
      var snv = SENTRY_VARIATIONS[state.varIndex % SENTRY_VARIATIONS.length];
      w.phase = 'walk';
      w.facing = -1;
      w.walkStartX = snv.walkStartX;
      w.x = snv.walkStartX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;

      var s = state.sentry;
      s.active = true;
      s.x = snv.sentryX;
      s.y = FLOOR_Y + 2;
      s.team = snv.team;
      s.side = 1;
      s.idle = 90;
      s.angle = 90;
      s.sweepDir = 1;
      s.phase = 'idle';
      s.lockTicks = 0;
      s.cooldown = 0;
      s.anim = 0;
      s.flareTicks = 0;
      s.disabled = false;
    } else if (state.mode === 'emp') {
      var ev = EMP_VARIATIONS[state.varIndex % EMP_VARIATIONS.length];
      w.phase = 'walk';
      w.facing = ev.walkFacing;
      w.walkStartX = ev.walkStartX;
      w.x = ev.walkStartX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;

      var es = state.sentry;
      es.active = true;
      es.x = ev.sentryX;
      es.y = FLOOR_Y + 2;
      es.team = ev.sentryTeam;
      es.side = ev.sentrySide;
      es.idle = ev.sentrySide < 0 ? 270 : 90;
      es.angle = es.idle;
      es.sweepDir = 1;
      es.phase = 'idle';
      es.lockTicks = 0;
      es.cooldown = 0;
      es.anim = 0;
      es.flareTicks = 0;
      es.disabled = false;

      for (var mi = 0; mi < ev.mines.length; mi++) {
        state.mines.push({
          x: ev.mines[mi],
          y: FLOOR_Y - 3,
          vx: 0,
          vy: 0,
          disabled: false,
          armed: false,
          flying: false,
          blinkOffset: mi * 9
        });
      }
    } else if (state.mode === 'trampoline') {
      var tv = TRAMPOLINE_VARIATIONS[state.varIndex % TRAMPOLINE_VARIATIONS.length];
      for (var ti = 0; ti < tv.trampolines.length; ti++) {
        state.trampolines.push({
          x: tv.trampolines[ti],
          y: FLOOR_Y,
          jumpTicks: 0,
          lift: 0,
          cooldown: 0
        });
      }
      w.phase = 'jump_air';
      w.facing = tv.facing;
      w.x = tv.startX;
      w.y = tv.startY;
      w.vx = tv.startVx;
      w.vy = tv.startVy;
      w.lnkTick = 14;
    } else if (state.mode === 'gravity_gun') {
      var gv = GRAVITY_GUN_VARIATIONS[state.varIndex % GRAVITY_GUN_VARIATIONS.length];
      w.phase = 'walk';
      w.facing = 1;
      w.walkStartX = gv.walkStartX;
      w.x = gv.walkStartX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;

      state.gg.active = true;
      state.gg.showGun = false;
      state.gg.aimDeg = -8;
      state.gg.openClaws = false;
      state.gg.stage = 'walk_in';
      state.gg.stageTick = 0;
      state.gg.carryStep = 0;
      state.gg.turnTargetFacing = 1;
      state.gg.turnStep = 'up';
      state.gg.turnHoldTicks = 0;
      state.gg.turnNextStage = 'carry';
      state.gg.holding = false;
      state.gg.heldKind = null;
      state.gg.throwFlash = 0;

      state.victim.active = true;
      state.victim.phase = 'idle';
      state.victim.x = gv.victimX;
      state.victim.y = FLOOR_Y;
      state.victim.vx = 0;
      state.victim.vy = 0;
      state.victim.facing = -1;
      state.victim.alpha = 1;

      if (gv.mode === 'mine') {
        state.mines.push({
          x: gv.mineX,
          y: FLOOR_Y - 3,
          vx: 0,
          vy: 0,
          disabled: false,
          armed: false,
          flying: false,
          blinkOffset: 0
        });
      }
    } else if (state.mode === 'bowling_ball') {
      var bv = BOWLING_VARIATIONS[state.varIndex % BOWLING_VARIATIONS.length];
      w.phase = 'idle';
      w.facing = bv.dir;
      w.x = CENTER_X;
      w.y = hillFloorY(CENTER_X);
      w.vx = 0;
      w.vy = 0;

      state.bowl.active = true;
      state.bowl.stage = 'idle_wait';
      state.bowl.stageTick = 0;
      state.bowl.throwsDone = 0;
      state.bowl.ball.active = false;

      state.victim.active = true;
      state.victim.phase = 'idle';
      state.victim.x = bv.victimX;
      state.victim.y = hillFloorY(bv.victimX);
      state.victim.vx = 0;
      state.victim.vy = 0;
      state.victim.facing = -bv.dir;
      state.victim.alpha = 1;

      state.mines.push({
        x: bv.mineX,
        y: hillFloorY(bv.mineX) - 3,
        vx: 0,
        vy: 0,
        rot: 0,
        spin: 0,
        alpha: 1,
        disabled: false,
        armed: false,
        flying: false,
        blinkOffset: 0
      });
    } else if (state.mode === 'respawn_zone') {
      var rv = RESPAWN_VARIATIONS[state.varIndex % RESPAWN_VARIATIONS.length];
      var rz = state.respawn;
      rz.active = true;
      rz.kind = rv.kind;
      rz.stageTick = 0;
      rz.flashTick = -999;
      rz.girderX1 = rv.girderX1;
      rz.girderX2 = rv.girderX2;
      rz.girderY = rv.girderY;
      rz.zoneX1 = rv.zoneX1;
      rz.zoneY1 = rv.zoneY1;
      rz.zoneX2 = rv.zoneX2;
      rz.zoneY2 = rv.zoneY2;
      rz.spawnX = rv.spawnX;
      rz.respawnAlpha = 1;
      rz.missile.active = false;

      if (rv.kind === 'bazooka') {
        rz.stage = 'baz_aim_in';
        rz.attacker.active = true;
        rz.attacker.x = rv.attackerX;
        rz.attacker.y = FLOOR_Y;
        rz.attacker.facing = rv.attackerFacing;
        rz.attacker.phase = 'baz_lnk';
        rz.attacker.tick = 0;
        rz.attacker.aimFrame = 16;
        w.phase = 'idle';
        w.facing = rv.facing;
        w.x = rv.targetX;
        w.walkStartX = rv.targetX;
        w.y = FLOOR_Y;
      } else {
        rz.stage = 'idle_girder';
        rz.attacker.active = false;
        w.phase = 'idle';
        w.facing = rv.facing;
        w.x = rv.spawnX;
        w.walkStartX = rv.spawnX;
        w.y = rv.girderY;
      }
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'water_zone') {
      var wv = WATER_ZONE_VARIATIONS[state.varIndex % WATER_ZONE_VARIATIONS.length];
      var wz = state.waterZone;
      wz.active = true;
      wz.kind = wv.kind;
      wz.stage = 'intro';
      wz.stageTick = 0;
      wz.targetY = FLOOR_Y + 8;
      wz.wavePhase = 0;
      wz.settledTicks = 0;
      wz.wormBreath = 0;
      wz.victimBreath = 0;
      wz.drownTick = 0;
      wz.victimDrownTick = 0;
      wz.swimPhase = 0;
      wz.swimMode = 'float';
      wz.swimSuit = (wv.kind === 'swim_suit');
      wz.throwPhase = 'none';
      wz.throwTick = 0;
      wz.throwAimFrame = 22;
      setActivePit(wv.kind === 'swim_suit');
      fluidClear();

      if (wv.kind === 'barrel_drown') {
        wz.levelY = FLOOR_Y + PIT_DEPTH + 4;
        wz.barrel.active = true;
        wz.barrel.x = 264;
        wz.barrel.y = pitFloorY(264) - 2;
        w.phase = 'idle';
        w.facing = 1;
        w.x = 166;
        w.walkStartX = 166;
        w.y = FLOOR_Y;
      } else if (wv.kind === 'swim_suit') {
        fluidFillPit(FLOOR_Y + 10);
        wz.levelY = FLOOR_Y + 10;
        wz.barrel.active = false;
        w.phase = 'walk';
        w.facing = 1;
        w.x = 122;
        w.walkStartX = 122;
        w.y = FLOOR_Y;
      } else {
        wz.levelY = FLOOR_Y + PIT_DEPTH + 4;
        wz.barrel.active = false;
        w.phase = 'idle';
        w.facing = 1;
        w.x = 166;
        w.walkStartX = 166;
        w.y = FLOOR_Y;

        state.victim.active = true;
        state.victim.phase = 'idle';
        state.victim.x = CENTER_X;
        state.victim.y = pitFloorY(CENTER_X);
        state.victim.vx = 0;
        state.victim.vy = 0;
        state.victim.facing = -1;
        state.victim.alpha = 1;
      }
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'wind_zone') {
      var wnv = WIND_ZONE_VARIATIONS[state.varIndex % WIND_ZONE_VARIATIONS.length];
      var wnz = state.windZone;
      wnz.active = true;
      wnz.kind = wnv.kind;
      wnz.zoneX1 = wnv.zoneX1;
      wnz.zoneY1 = wnv.zoneY1;
      wnz.zoneX2 = wnv.zoneX2;
      wnz.zoneY2 = wnv.zoneY2;
      wnz.dx = wnv.dx;
      wnz.dy = wnv.dy;
      wnz.push = wnv.push;
      wnz.inZoneTicks = 0;
      wnz.jet.active = (wnv.kind === 'jetpack');
      wnz.jet.thrustUp = false;
      wnz.jet.thrustHoriz = false;
      wnz.jet.stage = 'takeoff';
      wnz.jet.tick = 0;

      if (wnv.kind === 'heli') {
        w.visible = false;
        state.heli.active = true;
        state.heli.x = wnv.startX;
        state.heli.y = wnv.startY;
        state.heli.vx = wnv.baseVx;
        state.heli.vy = 0;
        state.heli.facing = wnv.facing;
        state.heli.angle = wnv.facing * 9;
        state.heli.frame = 0;
        state.heli.speed = Math.abs(wnv.baseVx);
        state.heli.flow = 0;
      } else {
        state.heli.active = false;
        w.visible = true;
        w.phase = 'jetpack';
        w.facing = wnv.facing;
        w.x = wnv.startX;
        w.walkStartX = wnv.startX;
        w.y = wnv.startY;
        w.vx = 0;
        w.vy = 0;
      }
    } else if (state.mode === 'low_gravity_zone') {
      var lgv = LOW_GRAV_VARIATIONS[state.varIndex % LOW_GRAV_VARIATIONS.length];
      var lg = state.lowGrav;
      lg.active = true;
      lg.zoneX1 = lgv.zoneX1;
      lg.zoneY1 = lgv.zoneY1;
      lg.zoneX2 = lgv.zoneX2;
      lg.zoneY2 = lgv.zoneY2;
      lg.keep = lgv.keep;
      lg.inZone = false;
      lg.wasInZone = false;

      w.phase = 'walk';
      w.facing = lgv.facing;
      w.x = lgv.startX;
      w.walkStartX = lgv.startX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;
    } else if (state.mode === 'kill_the_king') {
      var kv = KTK_VARIATIONS[state.varIndex % KTK_VARIATIONS.length];
      var ktk = state.ktk;
      ktk.active = true;
      ktk.stage = 'aim_in';
      ktk.stageTick = 0;
      ktk.aimFrame = 16;
      ktk.king.active = true;
      ktk.king.x = kv.kingX;
      ktk.king.y = FLOOR_Y;
      ktk.king.facing = kv.kingFacing;
      ktk.missile.active = false;
      ktk.defenders = [];
      for (var di = 0; di < kv.defenders.length; di++) {
        ktk.defenders.push({
          x: kv.defenders[di],
          y: FLOOR_Y,
          facing: kv.kingFacing,
          phase: 'idle',
          tick: 0
        });
      }

      w.phase = 'baz_lnk';
      w.facing = kv.attackerFacing;
      w.x = kv.attackerX;
      w.walkStartX = kv.attackerX;
      w.y = FLOOR_Y;
      w.vx = 0;
      w.vy = 0;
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

    // Update particles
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

    // Update brass casings (sentry_gun.lua lines 27-55)
    for (i = state.casings.length - 1; i >= 0; i--) {
      var c = state.casings[i];
      c.age++;
      c.x += c.vx;
      c.y += c.vy;
      c.vy += GRAVITY * 0.85;
      if (c.age >= 55 || c.y > H + 30) {
        state.casings.splice(i, 1);
      }
    }

    // Update uzihit impact flashes
    for (i = state.hitFlashes.length - 1; i >= 0; i--) {
      state.hitFlashes[i].age++;
      if (state.hitFlashes[i].age >= 10) {
        state.hitFlashes.splice(i, 1);
      }
    }

    // Update WA stock explosion (elipse50 + circle50 + expow only)
    if (state.explosion.active) {
      state.explosion.tick++;
      if (state.explosion.tick >= 44) {
        state.explosion.active = false;
      }
    }

    // Update EMP expanding wave (emp_limited.lua lines 133-144)
    if (state.emp.active) {
      state.emp.age++;
      var n = state.emp.age;
      var factor = 0.5 + 0.25 * Math.min(n, 31) + 0.075 * Math.max(0, n - 31);
      var waveR = 128 * factor;

      // Disable mines the moment the expanding EMP circle reaches them
      for (i = 0; i < state.mines.length; i++) {
        var m = state.mines[i];
        if (!m.disabled && Math.abs(m.x - state.emp.x) <= waveR) {
          m.disabled = true;
          spawnEmpShortSparks(m.x, m.y - 4);
        }
      }
      // Disable sentry the moment the expanding EMP circle reaches it
      if (state.sentry.active && !state.sentry.disabled && Math.abs(state.sentry.x - state.emp.x) <= waveR) {
        state.sentry.disabled = true;
        state.sentry.phase = 'disabled';
        state.sentry.flareTicks = 0;
        spawnEmpShortSparks(state.sentry.x, state.sentry.y - 22);
      }

      if (state.emp.age >= 95) {
        state.emp.active = false;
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
    } else if (state.mode === 'sentry') {
      stepSentryScenario(w);
    } else if (state.mode === 'emp') {
      stepEmpScenario(w);
    } else if (state.mode === 'trampoline') {
      stepTrampolineScenario(w);
    } else if (state.mode === 'gravity_gun') {
      stepGravityGunScenario(w);
    } else if (state.mode === 'bowling_ball') {
      stepBowlingBallScenario(w);
    } else if (state.mode === 'respawn_zone') {
      stepRespawnZoneScenario(w);
    } else if (state.mode === 'water_zone') {
      stepWaterZoneScenario(w);
    } else if (state.mode === 'wind_zone') {
      stepWindZoneScenario();
    } else if (state.mode === 'low_gravity_zone') {
      stepLowGravityScenario(w);
    } else if (state.mode === 'kill_the_king') {
      stepKillTheKingScenario(w);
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
    w.y = FLOOR_Y;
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

      var bodyY = w.y - WORM_FEET_OFFSET;
      if (
        !w.teleported &&
        w.x >= state.portal.leftX - 4 &&
        Math.abs(bodyY - state.portal.leftY) <= 38
      ) {
        w.teleported = true;
        spawnPortalBurst(state.portal.leftX, state.portal.leftY, state.portal.leftColor);
        state.portal.entryFlash = 14;

        if (state.portal.rightOnGround) {
          // Momentum redirects upward out of horizontal ground portal
          w.x = state.portal.rightX;
          w.y = state.portal.rightY - 14;
          w.vx = 2.2;
          w.vy = -6.0;
        } else {
          var nvx = w.vx;
          if (nvx < 2.2) nvx = Math.max(2.4, Math.abs(nvx));
          var nvy = w.vy > 0 ? -Math.max(1.8, Math.min(2.6, w.vy)) : Math.min(-1.6, w.vy);

          var offsetFromCenter = Math.max(-10, Math.min(10, bodyY - state.portal.leftY));
          w.x = state.portal.rightX + 8;
          w.y = state.portal.rightY + offsetFromCenter + WORM_FEET_OFFSET;
          w.vx = nvx;
          w.vy = nvy;
        }
        w.facing = 1;
        w.lnkTick = -1;

        spawnPortalBurst(state.portal.rightX, state.portal.rightY, state.portal.rightColor);
        state.portal.exitFlash = 14;
      }

      if (w.teleported && w.vy > 0 && w.y >= FLOOR_Y) {
        w.y = FLOOR_Y;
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

  function stepBeeScenario(w) {
    var bv = BEE_VARIATIONS[state.varIndex % BEE_VARIATIONS.length];
    var b = state.bee;

    if (b.active) {
      var speedPx = Math.abs(b.vx) + Math.abs(b.vy);
      var hold = Math.max(2, 5 - speedPx * 0.45);
      b.animTick++;
      if (b.animTick >= hold) {
        b.animTick = 0;
        b.frame = (b.frame + 1) % 4;
      }
    }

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

    if (b.phase === 'hover') {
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
          b.phase = 'kidnap';
          b.carrying = true;
          b.vx = bv.liftDriftVx;
          b.vy = -3.4;
          b.rot = 90;
          w.phase = 'kidnapped';
          w.x = b.x;
          w.y = b.y - 12;
        } else {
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
      b.vx = bv.liftDriftVx + Math.sin(state.tick * 0.22) * 0.45;
      b.vy = -3.6;
      b.x += b.vx;
      b.y += b.vy;
      b.rot = 90;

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

  /* ---- Sentry Gun Simulation (sentry_gun.lua + turret.lua) ---- */
  function stepSentryScenario(w) {
    var snv = SENTRY_VARIATIONS[state.varIndex % SENTRY_VARIATIONS.length];
    var s = state.sentry;
    var pivotX = s.x;
    var pivotY = s.y - 22;

    if (s.flareTicks > 0) s.flareTicks--;

    // Worm walking in from right (or mid-air hop in Variation 2) before being gunned down
    if (w.phase === 'walk') {
      stepWalkCycle(w);
      w.alpha = Math.min(1, Math.max(0, (PLAT_RIGHT - 16 - w.x) / 36));
      if (snv.wormHop && !w.hopped && w.x <= snv.hopAtX) {
        w.hopped = true;
        w.phase = 'jump_prep';
        w.prepTick = 0;
      }
    } else if (w.phase === 'jump_prep') {
      w.prepTick++;
      if (w.prepTick >= 8) {
        w.phase = 'jump_air';
        w.vx = -2.2;
        w.vy = -4.9;
        w.lnkTick = -1;
      }
    } else if (w.phase === 'jump_air') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;
      if (w.lnkTick < 0 && w.vy >= -0.9) w.lnkTick = 0;
      else if (w.lnkTick >= 0 && w.lnkTick < 14) w.lnkTick++;
      if (w.vy > 0 && w.y >= FLOOR_Y) {
        w.y = FLOOR_Y;
        w.vx = 0;
        w.vy = 0;
        w.phase = 'walk';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (w.phase === 'hurt_fly') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;
      // Bounce lightly along grass while still over the island as bullets keep shredding it right
      if (w.x <= PLAT_RIGHT + 10 && w.y >= FLOOR_Y && w.vy > 0) {
        w.y = FLOOR_Y;
        w.vy = -Math.abs(w.vy) * 0.35;
        w.vx *= 0.88;
      }
      // Fade cleanly out on the right side as gunned down into oblivion!
      if (w.x > PLAT_RIGHT - 48) {
        w.alpha = Math.max(0, 1 - (w.x - (PLAT_RIGHT - 48)) / 92);
      }
      if (w.x > W + 18 || w.alpha <= 0.01 || w.y > H + 50) {
        w.visible = false;
        w.phase = 'done';
        s.phase = 'idle';
        state.pauseTicks = 24;
      }
    }

    // Sentry AI: idle sweep -> acquire & lock -> rapid-fire shredding!
    if (s.phase === 'idle') {
      var sweepWant = s.idle + s.sweepDir * 10;
      s.angle = turnTowardDeg(s.angle, sweepWant, 0.55);
      if (Math.abs(((s.angle - sweepWant + 540) % 360) - 180) < 0.8) {
        s.sweepDir = -s.sweepDir;
      }
      if (w.visible && w.phase !== 'done' && w.x <= snv.detectAtX) {
        s.phase = 'lock';
        s.lockTicks = 14;
      }
    } else if (s.phase === 'lock') {
      var aimLock = turretAngleTo(pivotX, pivotY, w.x, w.y - 12);
      s.angle = turnTowardDeg(s.angle, aimLock, 3.0);
      s.lockTicks--;
      if (s.lockTicks <= 0) {
        s.phase = 'firing';
        s.cooldown = 0;
        s.anim = 0;
      }
    } else if (s.phase === 'firing') {
      if (!w.visible || w.phase === 'done' || w.alpha < 0.08) {
        s.phase = 'idle';
        return;
      }
      s.anim++;
      var aim = turretAngleTo(pivotX, pivotY, w.x, w.y - 12);
      s.angle = turnTowardDeg(s.angle, aim, 3.5);
      if (s.cooldown > 0) {
        s.cooldown--;
      } else {
        s.cooldown = snv.shotEvery;
        s.flareTicks = 3;

        // Muzzle point + bullet spread (sentry_gun.lua lines 64-68)
        var dev = rand(-2.2, 2.2);
        var rad = (s.angle + dev) * (Math.PI / 180);
        var mx = pivotX + Math.sin(rad) * 16;
        var my = pivotY + Math.cos(rad) * 16;

        // Eject brass shell casing
        var ejectRad = rad + (90 * s.side + rand(-17, 17)) * (Math.PI / 180);
        var ejectSp = rand(2.0, 3.1);
        state.casings.push({
          x: pivotX,
          y: pivotY,
          vx: Math.sin(ejectRad) * ejectSp,
          vy: Math.cos(ejectRad) * ejectSp - 1.2,
          age: 0
        });

        // Impact FX right on the worm: WA uzihit flash + blood droplets & smoke puffs (no tracer line)
        var hitX = w.x + rand(-6, 6);
        var hitY = w.y - 12 + rand(-7, 5);
        state.hitFlashes.push({ x: hitX, y: hitY, age: 0 });
        spawnSentryImpactFX(hitX, hitY);

        // Knock worm relentlessly rightward & juggle it off screen
        w.hitCount++;
        if (w.phase !== 'hurt_fly') {
          w.phase = 'hurt_fly';
          w.vx = snv.pushVx + 1.4;
          w.vy = snv.pushVy;
          w.facing = 1;
        } else {
          w.vx = Math.min(7.8, Math.max(2.4, w.vx + snv.pushVx));
          w.vy = Math.max(-4.8, Math.min(-1.4, w.vy - 1.55));
        }
      }
    }
  }

  /* ---- EMP Simulation (emp_limited.lua expanding glow ring + disabling mines & sentry) ---- */
  function stepEmpScenario(w) {
    var ev = EMP_VARIATIONS[state.varIndex % EMP_VARIATIONS.length];
    var s = state.sentry;

    // Sentry either sweeps / spots worm before EMP, or droops powerless 45 deg down after EMP
    if (s.disabled) {
      var restWant = s.idle - 45 * s.side;
      s.angle = turnTowardDeg(s.angle, restWant, 1.4);
    } else {
      var distW = Math.abs(w.x - s.x);
      if (distW < 290 && w.phase !== 'done') {
        // Alert red LED and tracking just as the worm pops EMP!
        s.phase = 'lock';
        var aimW = turretAngleTo(s.x, s.y - 22, w.x, w.y - 12);
        s.angle = turnTowardDeg(s.angle, aimW, 1.8);
      } else {
        s.phase = 'idle';
        var swWant = s.idle + s.sweepDir * 10;
        s.angle = turnTowardDeg(s.angle, swWant, 0.55);
        if (Math.abs(((s.angle - swWant + 540) % 360) - 180) < 0.8) {
          s.sweepDir = -s.sweepDir;
        }
      }
    }

    if (w.phase === 'walk') {
      stepWalkCycle(w);
      if (ev.walkFacing > 0) {
        w.alpha = Math.min(1, Math.max(0, (w.x - (PLAT_LEFT + 16)) / 36));
        if (!state.emp.triggered && w.x >= ev.empAtX) {
          w.phase = 'emp_cast';
          w.prepTick = 0;
          w.alpha = 1;
        }
      } else {
        w.alpha = Math.min(1, Math.max(0, (PLAT_RIGHT - 16 - w.x) / 36));
        if (!state.emp.triggered && w.x <= ev.empAtX) {
          w.phase = 'emp_cast';
          w.prepTick = 0;
          w.alpha = 1;
        }
      }
    } else if (w.phase === 'emp_cast') {
      w.prepTick++;
      if (w.prepTick === 12 && !state.emp.triggered) {
        state.emp.triggered = true;
        state.emp.active = true;
        state.emp.x = w.x;
        state.emp.y = w.y - 14;
        state.emp.age = 0;
      }
      if (w.prepTick >= 24) {
        w.phase = 'walk_out';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (w.phase === 'walk_out') {
      stepWalkCycle(w);
      var distExit = ev.walkFacing > 0 ? (ev.exitX - w.x) : (w.x - ev.exitX);
      if (distExit < 44) {
        w.alpha = Math.max(0, distExit / 44);
      }
      if (distExit <= 0) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 26;
      }
    }
  }

  /* ---- Trampoline Simulation (trampoline.lua BOUNCE=7 + lift 1..2, ACROSS=3) ---- */
  function stepTrampolineScenario(w) {
    var tv = TRAMPOLINE_VARIATIONS[state.varIndex % TRAMPOLINE_VARIATIONS.length];
    var i, tr;
    for (i = 0; i < state.trampolines.length; i++) {
      tr = state.trampolines[i];
      if (tr.jumpTicks > 0) tr.jumpTicks--;
      if (tr.cooldown > 0) tr.cooldown--;
    }

    if (w.phase === 'jump_air') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;

      if (w.lnkTick < 0 && w.vy >= -0.9) {
        w.lnkTick = 0;
      } else if (w.lnkTick >= 0 && w.lnkTick < 14) {
        w.lnkTick++;
      }

      // Check contact with trampoline top pad while falling
      if (w.vy > 0) {
        for (i = 0; i < state.trampolines.length; i++) {
          tr = state.trampolines[i];
          var padY = tr.y - 14;
          if (tr.cooldown === 0 && Math.abs(w.x - tr.x) <= 34 && w.y >= padY && w.y <= tr.y + 8) {
            tr.jumpTicks = 9;
            tr.cooldown = 14;
            tr.lift = (tr.lift % 2) + 1;
            w.bounces++;
            w.y = padY;
            var boostLift = w.bounces >= 2 ? 1.6 : tr.lift;
            w.vy = -(tv.bounceBaseVy + boostLift);
            w.vx = w.x <= tr.x ? tv.bounceVx : -tv.bounceVx;
            if (w.bounces >= 2) {
              w.vx = w.vx > 0 ? w.vx + 0.35 : w.vx - 0.35;
            }
            w.facing = w.vx >= 0 ? 1 : -1;
            w.lnkTick = -1;

            // Subtle white spring dust puffs from the pad edges
            for (var si = 0; si < 8; si++) {
              spawnSpark(
                w.x + rand(-18, 18),
                padY + 2,
                rand(-2.0, 2.0),
                rand(-2.2, -0.4),
                235, 240, 245,
                Math.floor(rand(10, 18)),
                rand(2.0, 3.6),
                0.08
              );
            }
            break;
          }
        }
      }

      // Land on physical grass floor after bouncing if still over the island
      if (w.bounces > 0 && w.vy > 0 && w.y >= FLOOR_Y && w.x >= PLAT_LEFT + 8 && w.x <= PLAT_RIGHT - 8) {
        w.y = FLOOR_Y;
        w.vx = 0;
        w.vy = 0;
        w.phase = 'walk_out';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }

      // Or exit cleanly off the sides if vaulted past the island
      if (w.x < -45 || w.x > W + 45 || w.y > H + 55) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    } else if (w.phase === 'walk_out') {
      stepWalkCycle(w);
      var edgeDist = w.facing > 0 ? ((PLAT_RIGHT - 16) - w.x) : (w.x - (PLAT_LEFT + 16));
      if (edgeDist < 42) {
        w.alpha = Math.max(0, edgeDist / 42);
      }
      if (edgeDist <= 0) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 24;
      }
    }
  }

  /* ---- Gravity Gun Simulation (gravity_gun.lua: STOP_RADIUS=40, PUSH=8.5, golden glow) ---- */
  function stepGravityGunScenario(w) {
    var gv = GRAVITY_GUN_VARIATIONS[state.varIndex % GRAVITY_GUN_VARIATIONS.length];
    var gg = state.gg;
    var v = state.victim;
    var m = state.mines.length > 0 ? state.mines[0] : null;
    if (gg.throwFlash > 0) gg.throwFlash--;

    // Always update victim when flying off after being shot or exploded
    if (v.active && v.phase === 'hurt_fly') {
      v.x += v.vx;
      v.y += v.vy;
      v.vy += GRAVITY;
      if (v.x < -55 || v.x > W + 55 || v.y > H + 65) {
        v.active = false;
        v.phase = 'done';
      }
    }

    // Update thrown live mine in Variation 2 until it detonates on the enemy worm!
    if (m && m.flying) {
      m.x += m.vx;
      m.y += m.vy;
      m.vy += GRAVITY * 0.72;
      if (state.tick % 2 === 0) {
        spawnSpark(m.x, m.y - 4, rand(-1.2, 1.2), rand(-1.6, 0.4), 255, 80, 30, 12, 2.8, 0.05);
      }
      var mdx = m.x - v.x;
      var mdy = m.y - (v.y - 12);
      if ((v.active && v.phase === 'idle' && (mdx * mdx + mdy * mdy <= 34 * 34 || m.x >= v.x - 10)) || m.y >= FLOOR_Y) {
        state.mines = [];
        m = null;
        state.explosion.active = true;
        state.explosion.x = v.x;
        state.explosion.y = v.y - 12;
        state.explosion.tick = 0;

        v.phase = 'hurt_fly';
        v.vx = 7.4;
        v.vy = -6.8;
        v.facing = 1;
      }
    }

    var rad = gg.aimDeg * (Math.PI / 180);
    var adx = Math.cos(rad);
    var ady = Math.sin(rad);
    var holdX = w.x + adx * 42;
    var holdY = (w.y - 12) + ady * 42;

    // Emit subtle golden gravity sparks while claws are open & holding/pulling
    if (gg.openClaws && state.tick % 4 === 0) {
      var spX = gg.showGun ? (w.x + adx * 24) : holdX;
      var spY = gg.showGun ? ((w.y - 12) + ady * 24) : holdY;
      spawnGlowParticle(
        spX + rand(-4, 4),
        spY + rand(-4, 4),
        rand(-0.9, 0.9),
        rand(-1.1, 0.5),
        3,
        0,
        14,
        28,
        3,
        0.1,
        0.02,
        0.3,
        0.75
      );
    }

    if (gg.stage === 'walk_in') {
      gg.showGun = false;
      gg.openClaws = false;
      stepWalkCycle(w);
      w.alpha = Math.min(1, Math.max(0, (w.x - (PLAT_LEFT + 16)) / 36));
      gg.aimDeg = -8;
      if (w.x >= gv.grabAtX) {
        w.alpha = 1;
        gg.stage = 'suck';
        gg.stageTick = 0;
        gg.showGun = true;
        gg.openClaws = true;
        if (gv.mode === 'worm') {
          v.phase = 'pulled';
        }
      }
    } else if (gg.stage === 'suck') {
      gg.stageTick++;
      gg.showGun = true;
      gg.openClaws = true;
      gg.aimDeg = -14;
      rad = gg.aimDeg * (Math.PI / 180);
      adx = Math.cos(rad);
      ady = Math.sin(rad);
      holdX = w.x + adx * 42;
      holdY = (w.y - 12) + ady * 42;

      if (gv.mode === 'worm') {
        var vxDiff = holdX - v.x;
        var vyDiff = (holdY + 12) - v.y;
        var vDist = Math.sqrt(vxDiff * vxDiff + vyDiff * vyDiff);
        if (vDist > 7) {
          var pullSp = vDist < 70 ? 7.2 : 5.2;
          v.x += (vxDiff / vDist) * pullSp;
          v.y += (vyDiff / vDist) * pullSp;
        } else {
          v.x = holdX;
          v.y = holdY + 12;
          v.phase = 'held';
          gg.holding = true;
          gg.heldKind = 'worm';
          gg.showGun = false;
          gg.stage = 'carry';
          gg.stageTick = 0;
          gg.carryStep = 0;
          w.walkStartX = w.x;
          w.walkPhase = 0;
        }
      } else if (m) {
        var mxDiff = holdX - m.x;
        var myDiff = holdY - m.y;
        var mDist = Math.sqrt(mxDiff * mxDiff + myDiff * myDiff);
        if (mDist > 6) {
          m.x += (mxDiff / mDist) * 5.8;
          m.y += (myDiff / mDist) * 5.8;
        } else {
          m.x = holdX;
          m.y = holdY;
          m.armed = true; // Trigger the mine right as it locks into the gravity field!
          gg.holding = true;
          gg.heldKind = 'mine';
          gg.showGun = false;
          gg.stage = 'arm';
          gg.stageTick = 0;
          w.walkStartX = w.x;
          w.walkPhase = 0;
        }
      }
    } else if (gg.stage === 'carry') {
      // Variation 1: hero walks around carrying the kidnapped worm (gun hidden while walking).
      // To reverse direction without dropping the held worm (gravity_gun.lua lines 161-162),
      // stop, pull out the Gravity Gun, aim straight up (-90 deg), flip facing, and lower aim!
      var stopX = gv.carryStops[gg.carryStep];
      var wantFace = stopX >= w.x ? 1 : -1;
      if (w.facing !== wantFace) {
        gg.stage = 'turn_up';
        gg.stageTick = 0;
        gg.showGun = true;
        gg.openClaws = true;
        gg.turnTargetFacing = wantFace;
        gg.turnStep = 'up';
        gg.turnHoldTicks = 0;
        gg.turnNextStage = 'carry';
        return;
      }
      gg.showGun = false;
      stepWalkCycle(w);
      gg.aimDeg = w.facing > 0 ? -16 : -164;
      rad = gg.aimDeg * (Math.PI / 180);
      adx = Math.cos(rad);
      ady = Math.sin(rad);
      v.x = w.x + adx * 42;
      v.y = (w.y - 12) + ady * 42 + 12 + Math.sin(state.tick * 0.28) * 2.5;
      v.facing = -w.facing;

      var reached = w.facing > 0 ? (w.x >= stopX) : (w.x <= stopX);
      if (reached) {
        gg.carryStep++;
        if (gg.carryStep >= gv.carryStops.length) {
          if (w.facing !== 1) {
            gg.stage = 'turn_up';
            gg.stageTick = 0;
            gg.showGun = true;
            gg.openClaws = true;
            gg.turnTargetFacing = 1;
            gg.turnStep = 'up';
            gg.turnHoldTicks = 0;
            gg.turnNextStage = 'throw';
          } else {
            gg.stage = 'throw';
            gg.stageTick = 0;
            gg.showGun = true;
            gg.openClaws = true;
          }
        }
      }
    } else if (gg.stage === 'turn_up') {
      // Game parity: stop walking, show Gravity Gun, lift held worm straight up (-90 deg),
      // flip facing overhead so the grip does not break, then lower aim to the new side.
      gg.stageTick++;
      gg.showGun = true;
      gg.openClaws = true;
      var sweepRate = 5.5;
      if (gg.turnStep === 'up') {
        if (gg.aimDeg > -90) {
          gg.aimDeg = Math.max(-90, gg.aimDeg - sweepRate);
        } else {
          gg.aimDeg = Math.min(-90, gg.aimDeg + sweepRate);
        }
        if (Math.abs(gg.aimDeg + 90) <= 0.1) {
          gg.aimDeg = -90;
          gg.turnStep = 'hold';
          gg.turnHoldTicks = 0;
        }
      } else if (gg.turnStep === 'hold') {
        gg.turnHoldTicks++;
        if (gg.turnHoldTicks === 2) {
          w.facing = gg.turnTargetFacing;
        }
        if (gg.turnHoldTicks >= 5) {
          gg.turnStep = 'down';
        }
      } else {
        var downTarget = w.facing > 0 ? -16 : -164;
        if (gg.aimDeg > downTarget) {
          gg.aimDeg = Math.max(downTarget, gg.aimDeg - sweepRate);
        } else {
          gg.aimDeg = Math.min(downTarget, gg.aimDeg + sweepRate);
        }
        if (Math.abs(gg.aimDeg - downTarget) <= 0.1) {
          gg.aimDeg = downTarget;
          gg.stage = gg.turnNextStage;
          gg.stageTick = 0;
          w.walkStartX = w.x;
          w.walkPhase = 0;
          if (gg.turnNextStage === 'carry') {
            gg.showGun = false;
          }
        }
      }

      rad = gg.aimDeg * (Math.PI / 180);
      adx = Math.cos(rad);
      ady = Math.sin(rad);
      v.x = w.x + adx * 42;
      v.y = (w.y - 12) + ady * 42 + 12;
      v.facing = -w.facing;
    } else if (gg.stage === 'arm') {
      // Variation 2: walk forward gunless carrying the triggered mine, then stop & pull out gun to aim!
      gg.stageTick++;
      if (w.x < gv.shootAtX) {
        w.facing = 1;
        gg.showGun = false;
        stepWalkCycle(w);
      } else {
        gg.showGun = true;
      }
      gg.aimDeg = -18;
      rad = gg.aimDeg * (Math.PI / 180);
      adx = Math.cos(rad);
      ady = Math.sin(rad);
      if (m) {
        m.x = w.x + adx * 42;
        m.y = (w.y - 12) + ady * 42 + Math.sin(state.tick * 0.35) * 1.5;
        if (state.tick % 5 === 0) {
          spawnSpark(m.x, m.y - 4, rand(-1.5, 1.5), rand(-2.2, -0.4), 255, 70, 35, 14, 2.8, 0.08);
        }
      }
      if (gg.stageTick >= 34 && w.x >= gv.shootAtX) {
        gg.stage = 'throw';
        gg.stageTick = 0;
        gg.showGun = true;
        gg.openClaws = true;
      }
    } else if (gg.stage === 'throw') {
      gg.stageTick++;
      gg.showGun = true;
      gg.openClaws = true;
      gg.aimDeg = -20;
      rad = gg.aimDeg * (Math.PI / 180);
      adx = Math.cos(rad);
      ady = Math.sin(rad);
      if (gg.stageTick === 8) {
        gg.holding = false;
        gg.throwFlash = 14;
        spawnGravityThrowTrail(w.x + adx * 22, (w.y - 12) + ady * 22, adx, ady, 130);
        if (gv.mode === 'worm') {
          v.phase = 'hurt_fly';
          v.vx = gv.throwVx;
          v.vy = gv.throwVy;
          v.facing = 1;
        } else if (m) {
          m.flying = true;
          m.vx = gv.throwVx;
          m.vy = gv.throwVy;
        }
      }
      if (gg.stageTick >= 22) {
        gg.showGun = false;
        gg.openClaws = false;
        gg.stage = 'retreat';
        gg.stageTick = 0;
        // Variation 1 exits right; Variation 2 walks back off the left side it appeared from!
        w.facing = gv.mode === 'mine' ? -1 : 1;
        gg.aimDeg = w.facing > 0 ? -6 : -174;
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (gg.stage === 'retreat') {
      gg.showGun = false;
      gg.openClaws = false;
      stepWalkCycle(w);
      var edgeX = w.facing > 0 ? (PLAT_RIGHT - 16) : (PLAT_LEFT + 16);
      var distLeft = w.facing > 0 ? (edgeX - w.x) : (w.x - edgeX);
      if (distLeft < 44) {
        w.alpha = Math.max(0, distLeft / 44);
      }
      if (distLeft <= 0) {
        w.visible = false;
        gg.stage = 'done';
        // Wait briefly if enemy/explosion is still finishing on screen
        if (!v.active && !state.explosion.active) {
          w.phase = 'done';
          state.pauseTicks = 24;
        }
      }
    } else if (gg.stage === 'done') {
      if (!v.active && !state.explosion.active) {
        w.phase = 'done';
        state.pauseTicks = 22;
      }
    }
  }

  /* ---- Bowling Ball Simulation (bowling_balls.lua: RADIUS=16, SPIN_X=0.06, hill roll & smooth loop) ---- */
  function stepBowlingBallScenario(w) {
    var bv = BOWLING_VARIATIONS[state.varIndex % BOWLING_VARIATIONS.length];
    var bw = state.bowl;
    var b = bw.ball;
    var v = state.victim;
    var m = state.mines.length > 0 ? state.mines[0] : null;
    var dir = bv.dir;
    var RADIUS = 16;

    // 1. Always step knocked-off enemy worm
    if (v.active && v.phase === 'hurt_fly') {
      v.x += v.vx;
      v.y += v.vy;
      v.vy += GRAVITY;
      if (v.x < -55 || v.x > W + 55 || v.y > H + 65) {
        v.active = false;
        v.phase = 'done';
      }
    }

    // 2. Always step knocked-off mine
    if (m && m.flying) {
      m.x += m.vx;
      m.y += m.vy;
      m.vy += GRAVITY;
      m.rot = (m.rot || 0) + (m.spin || dir * 0.24);
      if (m.x < -50 || m.x > W + 50 || m.y > H + 60) {
        state.mines = [];
        m = null;
      }
    }

    // 3. Always step active rolling bowling ball
    if (b.active) {
      b.vy += GRAVITY;
      b.x += b.vx;
      b.y += b.vy;

      // Hill terrain contact & rolling physics (bowling_balls.lua: BOUNCE=0.03, FRICTION=0.02, INERTIA)
      if (b.x >= PLAT_LEFT && b.x <= PLAT_RIGHT) {
        var surfY = hillFloorY(b.x);
        if (b.y + RADIUS >= surfY) {
          var slope = (hillFloorY(b.x + 1) - hillFloorY(b.x - 1)) * 0.5;
          var len = Math.sqrt(1 + slope * slope);
          var tx = 1 / len;
          var ty = slope / len;
          var nx = slope / len;
          var ny = -1 / len;

          b.y = surfY - RADIUS;
          var spn = b.vx * nx + b.vy * ny;
          var spt = b.vx * tx + b.vy * ty;
          if (spn < 0) {
            b.vx = b.vx - spn * nx * 1.03 - spt * tx * 0.012;
            b.vy = b.vy - spn * ny * 1.03 - spt * ty * 0.012;
          }
          // Extra downhill inertia matching PX INERTIA_X = 0.8 so the ball builds crisp crushing speed
          b.vx += tx * (ty * GRAVITY * 0.55);
          b.vy += ty * (ty * GRAVITY * 0.55);
        }
      }

      // Spin angle (bowling_balls.lua lines 91-96)
      var dRot = Math.min(0.6, 0.06 * Math.abs(b.vx) + 0.02 * Math.abs(b.vy));
      if (b.vx < 0) dRot = -dRot;
      b.rot += dRot;

      // Hit enemy worm sitting on the hillside
      if (v.active && v.phase === 'idle' && v.alpha >= 0.9) {
        var vdx = v.x - b.x;
        var vdy = (v.y - 10) - b.y;
        if (vdx * vdx + vdy * vdy <= (RADIUS + 11) * (RADIUS + 11)) {
          v.phase = 'hurt_fly';
          v.vx = dir * Math.max(5.8, Math.abs(b.vx) * 1.15);
          v.vy = Math.min(-4.6, b.vy - Math.abs(b.vx) * 0.82);
          v.facing = dir;
          b.vx *= 0.94;
          spawnBowlingHitFX(v.x, v.y - 10, dir, false);
        }
      }

      // Hit mine sitting lower on the hillside
      if (m && !m.flying && (m.alpha === undefined || m.alpha >= 0.9)) {
        var mdx = m.x - b.x;
        var mdy = m.y - b.y;
        if (mdx * mdx + mdy * mdy <= (RADIUS + 11) * (RADIUS + 11)) {
          m.flying = true;
          m.armed = true;
          m.vx = dir * Math.max(6.4, Math.abs(b.vx) * 1.2);
          m.vy = -4.2;
          m.spin = dir * 0.26;
          b.vx *= 0.96;
          spawnBowlingHitFX(m.x, m.y, dir, true);
        }
      }

      if (b.x < -45 || b.x > W + 45 || b.y > H + 55) {
        b.active = false;
      }
    }

    // 4. Main worm throw & smooth enemy/mine respawn cycle
    bw.stageTick++;
    if (bw.stage === 'idle_wait') {
      if (bw.stageTick >= 22) {
        bw.stage = 'windup';
        bw.stageTick = 0;
      }
    } else if (bw.stage === 'windup') {
      // wbblnk: 0..17 pull out ball, 18..22 hold, tick 23 drop ball, 23..32 put hands away
      if (bw.stageTick === 23) {
        var sx = w.x + dir * 14;
        b.active = true;
        b.x = sx;
        b.y = hillFloorY(sx) - RADIUS - 2;
        b.vx = dir * 1.45;
        b.vy = -1.1;
        b.rot = 0;
      }
      if (bw.stageTick >= 33) {
        bw.stage = 'roll';
        bw.stageTick = 0;
      }
    } else if (bw.stage === 'roll') {
      if (!b.active && !v.active && state.mines.length === 0) {
        bw.throwsDone++;
        if (state.autoCycle && bw.throwsDone >= 2) {
          state.pauseTicks = 20;
        } else {
          bw.stage = 'respawn';
          bw.stageTick = 0;
          // Respawn ONLY the enemy worm and mine smoothly back onto the hillside
          v.active = true;
          v.phase = 'idle';
          v.x = bv.victimX;
          v.y = hillFloorY(bv.victimX) - 10;
          v.vx = 0;
          v.vy = 0;
          v.facing = -dir;
          v.alpha = 0;

          state.mines = [{
            x: bv.mineX,
            y: hillFloorY(bv.mineX) - 13,
            vx: 0,
            vy: 0,
            rot: 0,
            spin: 0,
            alpha: 0,
            disabled: false,
            armed: false,
            flying: false,
            blinkOffset: 0
          }];
        }
      }
    } else if (bw.stage === 'respawn') {
      var rt = Math.min(1, bw.stageTick / 18);
      var ease = 1 - (1 - rt) * (1 - rt);
      v.alpha = rt;
      v.y = hillFloorY(bv.victimX) - 10 * (1 - ease);
      if (state.mines.length > 0) {
        state.mines[0].alpha = rt;
        state.mines[0].y = (hillFloorY(bv.mineX) - 3) - 10 * (1 - ease);
      }
      if (bw.stageTick === 18) {
        spawnSmokePuff(bv.victimX, hillFloorY(bv.victimX) - 2, 0, -0.4, 235, 14, 5, 13, 0.42);
        spawnSmokePuff(bv.mineX, hillFloorY(bv.mineX) - 2, 0, -0.4, 235, 14, 4, 11, 0.42);
      }
      if (bw.stageTick >= 24) {
        bw.stage = 'idle_wait';
        bw.stageTick = 8;
      }
    }
  }

  /* ---- 8x8 Gravity Columns + Symmetric Span Relaxation Fluid Grid (wf-lib/water_zones/lib/fluid_grid.lua) ---- */
  var FG_CELL = 8;
  var FG_COLS = Math.ceil(W / FG_CELL);   // 90
  var FG_ROWS = Math.ceil(H / FG_CELL);   // 44
  var FG_MAX = 16;                        // 1 unit = 0.5 px in 8x8 cell
  var FG_MIN_DRAW = 2;
  var fgLevel = new Int16Array(FG_COLS * FG_ROWS);
  var fgSolid = new Uint8Array(FG_COLS * FG_ROWS);
  var fgRowBuf = new Int16Array(FG_COLS);
  var fgRowOpen = new Uint8Array(FG_COLS);
  var fgFlux = new Int16Array(FG_COLS);
  var fgIsDrop = new Uint8Array(FG_COLS);
  var fgSolidReady = false;
  var fgSolidIsWide = false;

  function setActivePit(isWide) {
    var wantWide = !!isWide;
    PIT_LEFT = wantWide ? PIT_WIDE_LEFT : PIT_SMALL_LEFT;
    PIT_RIGHT = wantWide ? PIT_WIDE_RIGHT : PIT_SMALL_RIGHT;
    if (fgSolidIsWide !== wantWide) {
      fgSolidIsWide = wantWide;
      fgSolidReady = false;
    }
  }

  function pitIsSolidPx(x, y) {
    if (y >= PLAT_BOT_Y) return false;
    if (y < pitRockY(x)) return false;
    var t = (y - PLAT_Y) / (PLAT_BOT_Y - PLAT_Y);
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    var leftX = PLAT_LEFT + (PLAT_BOT_LEFT - PLAT_LEFT) * t;
    var rightX = PLAT_RIGHT + (PLAT_BOT_RIGHT - PLAT_RIGHT) * t;
    return x >= leftX && x <= rightX;
  }

  function ensurePitFluidSolid() {
    if (fgSolidReady) return;
    fgSolidReady = true;
    var cx, cy, sx, sy, hits;
    for (cy = 0; cy < FG_ROWS; cy++) {
      for (cx = 0; cx < FG_COLS; cx++) {
        hits = 0;
        for (sy = 0; sy < 4; sy++) {
          for (sx = 0; sx < 4; sx++) {
            if (pitIsSolidPx(cx * FG_CELL + sx * 2 + 1, cy * FG_CELL + sy * 2 + 1)) hits++;
          }
        }
        // fluid_grid.lua: SOLID_THRESHOLD = 6 out of 16
        fgSolid[cy * FG_COLS + cx] = (hits >= 6) ? 1 : 0;
      }
    }
  }

  function fluidClear() {
    ensurePitFluidSolid();
    for (var i = 0; i < fgLevel.length; i++) fgLevel[i] = 0;
  }

  function fluidDeposit(wx, wy, amount) {
    ensurePitFluidSolid();
    var scx = Math.max(0, Math.min(FG_COLS - 1, Math.floor(wx / FG_CELL)));
    var scy = Math.max(0, Math.min(FG_ROWS - 1, Math.floor(wy / FG_CELL)));
    var visited = new Uint8Array(FG_COLS * FG_ROWS);
    var qx = [scx];
    var qy = [scy];
    var head = 0;
    var rem = amount;
    visited[scy * FG_COLS + scx] = 1;
    var dirs = [[0, 0], [0, -1], [-1, 0], [1, 0], [0, 1]];
    while (head < qx.length && rem > 0) {
      var cx = qx[head];
      var cy = qy[head];
      head++;
      var idx = cy * FG_COLS + cx;
      if (!fgSolid[idx]) {
        var room = FG_MAX - fgLevel[idx];
        if (room > 0) {
          var add = rem < room ? rem : room;
          fgLevel[idx] += add;
          rem -= add;
        }
      }
      for (var d = 1; d < dirs.length; d++) {
        var nx = cx + dirs[d][0];
        var ny = cy + dirs[d][1];
        if (nx >= 0 && nx < FG_COLS && ny >= 0 && ny < FG_ROWS) {
          var nidx = ny * FG_COLS + nx;
          if (!visited[nidx] && !fgSolid[nidx]) {
            visited[nidx] = 1;
            qx.push(nx);
            qy.push(ny);
          }
        }
      }
    }
  }

  function fluidFillPit(surfaceY) {
    fluidClear();
    var cx, cy, cellTop, cellBot, fillPx, lv;
    for (cy = 0; cy < FG_ROWS; cy++) {
      cellTop = cy * FG_CELL;
      cellBot = cellTop + FG_CELL;
      if (cellBot <= surfaceY) continue;
      for (cx = Math.floor(PIT_LEFT / FG_CELL); cx <= Math.ceil(PIT_RIGHT / FG_CELL); cx++) {
        var idx = cy * FG_COLS + cx;
        if (fgSolid[idx]) continue;
        var midX = cx * FG_CELL + 4;
        if (midX < PIT_LEFT || midX > PIT_RIGHT) continue;
        if (cellTop >= pitRockY(midX)) continue;
        fillPx = Math.min(FG_CELL, cellBot - surfaceY);
        lv = Math.min(FG_MAX, Math.round(fillPx * 2));
        if (lv > 0) fgLevel[idx] = lv;
      }
    }
  }

  function fluidSampleSurfaceY(wx) {
    var cx = Math.max(0, Math.min(FG_COLS - 1, Math.floor(wx / FG_CELL)));
    for (var cy = 0; cy < FG_ROWS; cy++) {
      var lv = fgLevel[cy * FG_COLS + cx];
      if (lv >= FG_MIN_DRAW) {
        return (cy + 1) * FG_CELL - lv * 0.5;
      }
    }
    return FLOOR_Y + PIT_DEPTH + 10;
  }

  // Exact wf-lib/water_zones/lib/fluid_grid.lua solver (fast mode: max_flow = 6, Bresenham prefix-sum flux + flat-pool snap)
  function stepFluidGrid() {
    var cy, cx, base, belowBase, i, bi, lv, blv, room, amt, k;
    var moved = 0;
    var maxFlow = 6; // drain_speed = "fast" (relax_sweeps = 3 -> max_flow = 6)

    // Pass 1: Vertical gravity (bottom-to-top)
    for (cy = FG_ROWS - 2; cy >= 0; cy--) {
      base = cy * FG_COLS;
      belowBase = (cy + 1) * FG_COLS;
      for (cx = 0; cx < FG_COLS; cx++) {
        i = base + cx;
        lv = fgLevel[i];
        if (lv > 0) {
          bi = belowBase + cx;
          if (!fgSolid[bi]) {
            blv = fgLevel[bi];
            room = FG_MAX - blv;
            if (room > 0) {
              amt = lv < room ? lv : room;
              fgLevel[i] = lv - amt;
              fgLevel[bi] = blv + amt;
              moved += amt;
            }
          }
        }
      }
    }

    // Pass 2: Unified Drop-Aware Bresenham Prefix-Sum Flux + Flat-Pool Snap (fluid_grid.lua lines 2151-2360)
    for (cy = FG_ROWS - 2; cy >= 0; cy--) {
      base = cy * FG_COLS;
      belowBase = (cy + 1) * FG_COLS;
      for (cx = 0; cx < FG_COLS; cx++) {
        i = base + cx;
        if (fgSolid[i]) {
          fgRowOpen[cx] = 0;
        } else {
          bi = belowBase + cx;
          fgRowOpen[cx] = (!fgSolid[bi] && fgLevel[bi] < FG_MAX) ? 2 : 1;
        }
      }

      cx = 0;
      while (cx < FG_COLS) {
        var st = fgRowOpen[cx];
        var canEnter = (st === 1) || (st === 2 && ((cx > 0 && fgRowOpen[cx - 1] === 1) || (cx + 1 < FG_COLS && fgRowOpen[cx + 1] === 1)));
        if (!canEnter) {
          cx++;
          continue;
        }
        var rx0 = cx;
        var runHasWater = false;
        var runTotal = 0;
        var runMin = FG_MAX;
        var runMax = 0;
        var supported = true;
        while (cx < FG_COLS) {
          var rst = fgRowOpen[cx];
          if (rst === 0) break;
          if (rst === 2 && !((cx > 0 && fgRowOpen[cx - 1] === 1) || (cx + 1 < FG_COLS && fgRowOpen[cx + 1] === 1))) {
            break;
          }
          lv = fgLevel[base + cx];
          if (lv > 0) runHasWater = true;
          runTotal += lv;
          if (lv < runMin) runMin = lv;
          if (lv > runMax) runMax = lv;
          if (rst === 2) supported = false;
          cx++;
        }
        var rlen = cx - rx0;
        if (!runHasWater || rlen < 2) continue;

        if (supported && (runMax - runMin) <= 2) {
          // Fast flat-pool snap: uniform Bresenham target so surface settles dead-flat
          var halfR = rlen >> 1;
          var prevT = 0;
          for (k = 0; k < rlen; k++) {
            var curT = Math.floor((runTotal * (k + 1) + halfR) / rlen);
            var target = curT - prevT;
            prevT = curT;
            i = base + rx0 + k;
            if (fgLevel[i] !== target) {
              moved += Math.abs(fgLevel[i] - target);
              fgLevel[i] = target;
            }
          }
        } else {
          // Drop-aware prefix-sum flux across entire contiguous run
          var dropCnt = 0;
          for (k = 0; k < rlen; k++) {
            fgRowBuf[k] = fgLevel[base + rx0 + k];
            var isD = (fgRowOpen[rx0 + k] === 2) ? 1 : 0;
            fgIsDrop[k] = isD;
            if (isD) dropCnt++;
          }
          var restCnt = rlen - dropCnt;
          var dcap = dropCnt * FG_MAX;
          var dropTotal = dropCnt > 0 ? (runTotal < dcap ? runTotal : dcap) : 0;
          var restTotal = runTotal - dropTotal;
          var halfD = dropCnt >> 1;
          var halfN = restCnt >> 1;
          var actualCum = 0;
          var dSeen = 0;
          var nSeen = 0;
          for (k = 0; k < rlen - 1; k++) {
            actualCum += fgRowBuf[k];
            if (fgIsDrop[k]) dSeen++;
            else nSeen++;
            var targetDropCum = dropCnt > 0 ? Math.floor((dropTotal * dSeen + halfD) / dropCnt) : 0;
            var targetRestCum = restCnt > 0 ? Math.floor((restTotal * nSeen + halfN) / restCnt) : 0;
            var cum = actualCum - (targetDropCum + targetRestCum);
            if (cum > maxFlow) fgFlux[k] = maxFlow;
            else if (cum < -maxFlow) fgFlux[k] = -maxFlow;
            else fgFlux[k] = cum;
          }
          // Sweep 1 (flowing right): right-to-left opens room first
          for (k = rlen - 2; k >= 0; k--) {
            var f = fgFlux[k];
            if (f > 0) {
              var a = fgRowBuf[k];
              var b = fgRowBuf[k + 1];
              var cap = FG_MAX - b;
              if (f > a) f = a;
              if (f > cap) f = cap;
              if (f > 0) {
                fgRowBuf[k] = a - f;
                fgRowBuf[k + 1] = b + f;
                moved += f;
              }
            }
          }
          // Sweep 2 (flowing left): left-to-right opens room first
          for (k = 0; k < rlen - 1; k++) {
            var fl = fgFlux[k];
            if (fl < 0) {
              var a2 = fgRowBuf[k];
              var b2 = fgRowBuf[k + 1];
              var m = -fl;
              var cap2 = FG_MAX - a2;
              if (m > b2) m = b2;
              if (m > cap2) m = cap2;
              if (m > 0) {
                fgRowBuf[k] = a2 + m;
                fgRowBuf[k + 1] = b2 - m;
                moved += m;
              }
            }
          }
          for (k = 0; k < rlen; k++) {
            fgLevel[base + rx0 + k] = fgRowBuf[k];
          }
        }
      }
    }
    return moved;
  }

  /* ---- Respawn Zone Simulation (Var 1: Bazooka blast -> fall off -> respawn; Var 2: Fall damage -> wdie -> respawn) ---- */
  function triggerRespawnAtGirder(w, rv, rz) {
    rz.stage = 'respawned';
    rz.stageTick = 0;
    rz.flashTick = state.tick;
    w.visible = true;
    w.phase = 'idle';
    w.facing = rv.facing;
    w.x = rv.spawnX;
    w.walkStartX = rv.spawnX;
    w.y = rv.girderY;
    w.vx = 0;
    w.vy = 0;
    w.alpha = 1;
    for (var i = 0; i < 16; i++) {
      var a = rand(0, Math.PI * 2);
      var sp = rand(1.2, 4.2);
      spawnSpark(w.x, w.y - 12, Math.cos(a) * sp, Math.sin(a) * sp - 1.2, 60, 224, 100, Math.floor(rand(18, 32)), rand(2.2, 4.0), 0.06);
    }
  }

  function stepRespawnZoneScenario(w) {
    var rv = RESPAWN_VARIATIONS[state.varIndex % RESPAWN_VARIATIONS.length];
    var rz = state.respawn;
    var att = rz.attacker;
    var ms = rz.missile;
    rz.stageTick++;

    if (rz.kind === 'bazooka') {
      if (rz.stage === 'baz_aim_in') {
        att.phase = 'baz_lnk';
        att.tick++;
        if (rz.stageTick >= 14) {
          rz.stage = 'baz_aim_hold';
          rz.stageTick = 0;
          att.phase = 'baz_aim';
        }
      } else if (rz.stage === 'baz_aim_hold') {
        att.phase = 'baz_aim';
        // WA wbaz: frame 16 = horizontal, 31 = straight UP; aim UP to ~29 deg -> frame 21
        att.aimFrame = Math.round(16 + Math.min(1, rz.stageTick / 12) * 5);
        if (rz.stageTick >= 18) {
          rz.stage = 'baz_fly';
          rz.stageTick = 0;
          ms.active = true;
          ms.x = att.x + rv.attackerFacing * 14;
          ms.y = att.y - 16;
          ms.vx = rv.shotVx;
          ms.vy = rv.shotVy;
          spawnSmokePuff(ms.x, ms.y, -rv.attackerFacing * 0.8, -0.5, 235, 18, 5, 14, 0.65);
        }
      } else if (rz.stage === 'baz_fly') {
        if (rz.stageTick >= 10) att.phase = 'idle';
        if (ms.active) {
          ms.x += ms.vx;
          ms.y += ms.vy;
          ms.vy += GRAVITY;
          if (state.tick % 2 === 0) {
            spawnSmokePuff(ms.x, ms.y, rand(-0.3, 0.3), rand(-0.4, 0.1), 232, 16, 4, 11, 0.55);
          }
          var dx = ms.x - w.x;
          var dy = ms.y - (w.y - 12);
          if (dx * dx + dy * dy <= 22 * 22 || ms.x <= w.x + 8) {
            ms.active = false;
            state.explosion.active = true;
            state.explosion.x = w.x + 6;
            state.explosion.y = w.y - 12;
            state.explosion.tick = 0;
            w.phase = 'hurt_fly';
            w.vx = -5.8;
            w.vy = -4.6;
            rz.stage = 'target_fly_down';
            rz.stageTick = 0;
          }
        }
      } else if (rz.stage === 'target_fly_down') {
        att.phase = 'idle';
        w.x += w.vx;
        w.y += w.vy;
        w.vy += GRAVITY;
        if (w.y >= H + 18 || w.x < -20) {
          w.visible = false;
          triggerRespawnAtGirder(w, rv, rz);
        }
      } else if (rz.stage === 'respawned') {
        if (rz.stageTick >= 68) {
          state.pauseTicks = 18;
        }
      }
      return;
    }

    // Var 2: Fall damage death -> wdie (60f @ 35 fps) -> explosion -> respawn on girder
    if (rz.stage === 'idle_girder') {
      w.phase = 'idle';
      w.y = rv.girderY;
      if (rz.stageTick >= 20) {
        rz.stage = 'walk_girder';
        rz.stageTick = 0;
        w.phase = 'walk';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (rz.stage === 'walk_girder') {
      stepWalkCycle(w);
      w.y = rv.girderY;
      var edgeX = rv.facing > 0 ? (rv.girderX2 - 12) : (rv.girderX1 + 12);
      var reachedEdge = rv.facing > 0 ? (w.x >= edgeX) : (w.x <= edgeX);
      if (reachedEdge) {
        w.x = edgeX;
        rz.stage = 'jump_prep';
        rz.stageTick = 0;
        w.phase = 'jump_prep';
        w.prepTick = 0;
      }
    } else if (rz.stage === 'jump_prep') {
      w.prepTick++;
      if (w.prepTick >= 10) {
        rz.stage = 'jump_air';
        rz.stageTick = 0;
        w.phase = 'jump_air';
        w.vx = rv.jumpVx;
        w.vy = rv.jumpVy;
        w.lnkTick = -1;
      }
    } else if (rz.stage === 'jump_air') {
      w.x += w.vx;
      w.y += w.vy;
      w.vy += GRAVITY;
      if (w.lnkTick < 0 && w.vy >= -0.8) {
        w.lnkTick = 0;
      } else if (w.lnkTick >= 0 && w.lnkTick < 14) {
        w.lnkTick++;
      }
      if (w.vy > 0 && w.y >= FLOOR_Y) {
        w.y = FLOOR_Y;
        w.vx = 0;
        w.vy = 0;
        // Fall damage puff + wdie
        for (var p = 0; p < 6; p++) {
          spawnSmokePuff(w.x + rand(-8, 8), FLOOR_Y - 2, rand(-1.3, 1.3), rand(-1.0, -0.2), 228, 16, 4.5, 11, 0.55);
        }
        rz.stage = 'die';
        rz.stageTick = 0;
        w.phase = 'die';
        w.dieTick = 0;
      }
    } else if (rz.stage === 'die') {
      // Authentic WA wdie.spr: 60 frames @ 35 fps -> ceil(60 * 50 / 35) = 86 ticks
      w.dieTick++;
      if (w.dieTick >= 86) {
        state.explosion.active = true;
        state.explosion.x = w.x;
        state.explosion.y = w.y - 12;
        state.explosion.tick = 0;
        triggerRespawnAtGirder(w, rv, rz);
      }
    } else if (rz.stage === 'respawned') {
      if (rz.stageTick >= 68) {
        state.pauseTicks = 18;
      }
    }
  }

  /* ---- Water Zone Simulation (wf-lib/water_zones + wf-lib/px oil_drums + swim_suit + thrownFireAnim.ts) ---- */
  function spawnWaterSplash(x, y, count, power) {
    var wz = state.waterZone;
    var i, a, sp;
    for (i = 0; i < count; i++) {
      a = (Math.random() - 0.5) * 2.2;
      sp = (1.5 + Math.random() * 3.5) * power;
      wz.globs.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y,
        vx: Math.sin(a) * sp,
        vy: -Math.abs(Math.cos(a)) * sp * 1.1 - 1.2,
        age: 0,
        life: 14 + Math.floor(Math.random() * 18),
        size: 3 + Math.random() * 4
      });
    }
  }

  function spawnWaterBubble(x, y, surfY) {
    var wz = state.waterZone;
    if (wz.bubbles.length > 48) return;
    wz.bubbles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y,
      vy: -(0.6 + Math.random() * 0.8),
      surfaceY: surfY || (FLOOR_Y + 8),
      age: 0,
      life: 55 + Math.floor(Math.random() * 45),
      frame: Math.floor(Math.random() * 4)
    });
  }

  // Authentic Weapon Editor thrown sequence: wthrow (9 ticks) -> wthrbak (20 ticks @ 25 Hz) -> idle
  function stepThrowRecovery(w, wz) {
    if (wz.throwPhase === 'throw') {
      wz.throwTick++;
      w.phase = 'grn_throw';
      if (wz.throwTick >= 9) {
        wz.throwPhase = 'back';
        wz.throwTick = 0;
        w.phase = 'grn_back';
      }
    } else if (wz.throwPhase === 'back') {
      wz.throwTick++;
      w.phase = 'grn_back';
      if (wz.throwTick >= 20) {
        wz.throwPhase = 'none';
        wz.throwTick = 0;
        w.phase = 'idle';
      }
    }
  }

  function stepWaterZoneScenario(w) {
    var wz = state.waterZone;
    var v = state.victim;
    wz.stageTick++;
    // Authentic wave speed: WAVE_SPEED = 0x7AE / 65536 cycles/frame (water_render.lua)
    wz.wavePhase = (wz.wavePhase + (0x7AE / 65536)) % 1;
    var fluidMoved = stepFluidGrid();
    if (fluidMoved <= 2) wz.settledTicks++;
    else wz.settledTicks = 0;
    wz.levelY = fluidSampleSurfaceY(CENTER_X);

    var i, g, b;
    for (i = wz.globs.length - 1; i >= 0; i--) {
      g = wz.globs[i];
      g.age++;
      g.vy += GRAVITY;
      g.x += g.vx;
      g.y += g.vy;
      if (g.age >= g.life) {
        wz.globs.splice(i, 1);
      }
    }
    for (i = wz.bubbles.length - 1; i >= 0; i--) {
      b = wz.bubbles[i];
      b.age++;
      b.y += b.vy;
      if (b.age >= b.life || b.y <= b.surfaceY) {
        wz.bubbles.splice(i, 1);
      }
    }

    if (wz.kind === 'barrel_drown') {
      if (wz.stage === 'intro') {
        w.phase = 'idle';
        if (wz.stageTick >= 16) {
          wz.stage = 'grn_lnk';
          wz.stageTick = 0;
          w.phase = 'grn_lnk';
        }
      } else if (wz.stage === 'grn_lnk') {
        if (wz.stageTick >= 20) {
          wz.stage = 'grn_aim';
          wz.stageTick = 0;
          wz.throwAimFrame = 22;
          w.phase = 'grn_aim';
        }
      } else if (wz.stage === 'grn_aim') {
        w.phase = 'grn_aim';
        if (wz.stageTick >= 10) {
          wz.stage = 'throw_barrel';
          wz.stageTick = 0;
          wz.throwPhase = 'throw';
          wz.throwTick = 0;
          w.phase = 'grn_throw';
          wz.proj.active = true;
          wz.proj.kind = 'grenade';
          wz.proj.x = w.x + 8;
          wz.proj.y = w.y - 16;
          wz.proj.vx = 3.5;
          wz.proj.vy = -4.1;
          wz.proj.rot = 0;
        }
      } else if (wz.stage === 'throw_barrel') {
        stepThrowRecovery(w, wz);
        if (wz.proj.active) {
          wz.proj.x += wz.proj.vx;
          wz.proj.y += wz.proj.vy;
          wz.proj.vy += GRAVITY;
          wz.proj.rot += 0.25;
          var bdx = wz.proj.x - wz.barrel.x;
          var bdy = wz.proj.y - (wz.barrel.y - 10);
          if (bdx * bdx + bdy * bdy <= 24 * 24 || wz.proj.x >= wz.barrel.x - 4) {
            wz.proj.active = false;
            wz.barrel.active = false;
            state.explosion.active = true;
            state.explosion.x = wz.barrel.x;
            state.explosion.y = wz.barrel.y - 12;
            state.explosion.tick = 0;
            // wf-lib/px/lib/oil_drums.lua BURST.water: deposit directly into fluid grid + 22 splash droplets
            fluidDeposit(wz.barrel.x, wz.barrel.y - 8, 125 * FG_MAX);
            wz.settledTicks = 0;
            spawnWaterSplash(wz.barrel.x, wz.barrel.y - 6, 22, 1.35);
            wz.stage = 'fill_pit';
            wz.stageTick = 0;
          }
        }
      } else if (wz.stage === 'fill_pit') {
        stepThrowRecovery(w, wz);
        if (wz.throwPhase === 'none' && ((wz.stageTick >= 30 && wz.settledTicks >= 8) || wz.stageTick >= 120)) {
          wz.stage = 'walk_to_pit';
          wz.stageTick = 0;
          w.phase = 'walk';
          w.walkStartX = w.x;
          w.walkPhase = 0;
        }
      } else if (wz.stage === 'walk_to_pit') {
        stepWalkCycle(w);
        w.y = pitFloorY(w.x);
        if (w.x >= 230) {
          wz.stage = 'jump_prep';
          wz.stageTick = 0;
          w.phase = 'jump_prep';
          w.prepTick = 0;
        }
      } else if (wz.stage === 'jump_prep') {
        w.prepTick++;
        if (w.prepTick >= 10) {
          wz.stage = 'jump_in';
          wz.stageTick = 0;
          w.phase = 'jump_air';
          w.vx = 2.65;
          w.vy = -4.2;
          w.lnkTick = -1;
        }
      } else if (wz.stage === 'jump_in') {
        w.x += w.vx;
        w.y += w.vy;
        w.vy += GRAVITY;
        if (w.lnkTick < 0 && w.vy >= -0.8) w.lnkTick = 0;
        else if (w.lnkTick >= 0 && w.lnkTick < 14) w.lnkTick++;
        var surfHere = fluidSampleSurfaceY(w.x);
        if (w.y >= surfHere + 4) {
          spawnWaterSplash(w.x, surfHere, 14, 1.0);
          // Airborne jump into deep pit -> instadrown on impact
          wz.stage = 'drown';
          wz.stageTick = 0;
          wz.drownTick = 0;
          w.phase = 'drown';
        }
      } else if (wz.stage === 'drown') {
        // water_physics.lua step_sink_rec: DRAG = 0.8, SINK_ACC = 0.3, NO floor stop (disappears behind terrain!)
        wz.drownTick++;
        w.vx *= 0.8;
        w.vy = w.vy * 0.8 + 0.3;
        w.x += w.vx;
        w.y += w.vy;
        var sY = fluidSampleSurfaceY(w.x);
        if (wz.drownTick % 4 === 0 && w.y < pitRockY(w.x) + 18) {
          spawnWaterBubble(w.x + w.facing * 3, w.y - 12, sY);
        }
        if (wz.drownTick >= 68 || w.y > pitRockY(w.x) + 46) {
          w.visible = false;
          state.pauseTicks = 20;
        }
      }
    } else if (wz.kind === 'swim_suit') {
      if (wz.stage === 'intro') {
        stepWalkCycle(w);
        w.y = pitFloorY(w.x);
        if (w.x >= 184) {
          wz.stage = 'jump_prep';
          wz.stageTick = 0;
          w.phase = 'jump_prep';
          w.prepTick = 0;
        }
      } else if (wz.stage === 'jump_prep') {
        w.prepTick++;
        if (w.prepTick >= 10) {
          wz.stage = 'jump_in';
          wz.stageTick = 0;
          w.phase = 'jump_air';
          w.vx = 2.4;
          w.vy = -3.8;
          w.lnkTick = -1;
        }
      } else if (wz.stage === 'jump_in') {
        w.x += w.vx;
        w.y += w.vy;
        w.vy += GRAVITY;
        if (w.lnkTick < 0 && w.vy >= -0.8) w.lnkTick = 0;
        else if (w.lnkTick >= 0 && w.lnkTick < 14) w.lnkTick++;
        if (w.y >= wz.levelY + 14) {
          spawnWaterSplash(w.x, wz.levelY, 12, 0.85);
          wz.stage = 'swim';
          wz.stageTick = 0;
          wz.swimMode = 'float';
          wz.swimPhase = 0;
          w.phase = 'swim';
          w.vx = 1.6;
          w.vy = 0.6;
        }
      } else if (wz.stage === 'swim') {
        if (wz.stageTick < 18) {
          wz.swimMode = 'float';
          wz.swimPhase = (wz.swimPhase + 0.0099 * 2.4) % 1;
          w.vx = w.vx / 1.05;
          w.vy = (wz.levelY + 24 - w.y) * 0.12;
        } else {
          wz.swimMode = 'swim';
          wz.swimPhase = (wz.swimPhase + 0.032) % 1;
          w.vx = Math.min(3.2, (w.vx + 0.2) / 1.05);
          var maxSafeY = pitFloorY(w.x) - 6;
          var targetSwimY = Math.min(maxSafeY, wz.levelY + 20 + Math.sin(wz.stageTick * 0.14) * 4);
          w.vy = (targetSwimY - w.y) * 0.14;
        }
        w.x += w.vx;
        w.y += w.vy;
        if (w.y > pitFloorY(w.x) - 4) w.y = pitFloorY(w.x) - 4;
        if (wz.stageTick % 5 === 0) {
          spawnWaterBubble(w.x - 10, w.y - 8, wz.levelY);
        }
        if (w.x >= 468) {
          spawnWaterSplash(w.x, wz.levelY, 10, 0.8);
          wz.stage = 'jump_out';
          wz.stageTick = 0;
          w.phase = 'jump_air';
          w.vx = 2.6;
          w.vy = -5.2;
          w.lnkTick = -1;
        }
      } else if (wz.stage === 'jump_out') {
        w.x += w.vx;
        w.y += w.vy;
        w.vy += GRAVITY;
        if (w.lnkTick < 0 && w.vy >= -0.8) w.lnkTick = 0;
        else if (w.lnkTick >= 0 && w.lnkTick < 14) w.lnkTick++;
        if (w.vy > 0 && w.x >= 538 && w.y >= FLOOR_Y) {
          w.y = FLOOR_Y;
          w.vx = 0;
          w.vy = 0;
          wz.stage = 'walk_out';
          wz.stageTick = 0;
          w.phase = 'walk_out';
          w.walkStartX = w.x;
          w.walkPhase = 0;
        }
      } else if (wz.stage === 'walk_out') {
        stepWalkCycle(w);
        var ed = (PLAT_RIGHT - 16) - w.x;
        if (ed < 42) w.alpha = Math.max(0, ed / 42);
        if (ed <= 0) {
          w.visible = false;
          state.pauseTicks = 20;
        }
      }
    } else {
      // balloon_enemy: throw Water Balloon -> deposits into fluid grid -> floods pit & drowns enemy behind terrain
      if (wz.stage === 'intro') {
        w.phase = 'idle';
        if (wz.stageTick >= 16) {
          wz.stage = 'grn_lnk';
          wz.stageTick = 0;
          w.phase = 'grn_lnk';
        }
      } else if (wz.stage === 'grn_lnk') {
        if (wz.stageTick >= 20) {
          wz.stage = 'grn_aim';
          wz.stageTick = 0;
          wz.throwAimFrame = 23;
          w.phase = 'grn_aim';
        }
      } else if (wz.stage === 'grn_aim') {
        w.phase = 'grn_aim';
        if (wz.stageTick >= 10) {
          wz.stage = 'throw_balloon';
          wz.stageTick = 0;
          wz.throwPhase = 'throw';
          wz.throwTick = 0;
          w.phase = 'grn_throw';
          wz.proj.active = true;
          wz.proj.kind = 'balloon';
          wz.proj.x = w.x + 8;
          wz.proj.y = w.y - 16;
          wz.proj.vx = 4.25;
          wz.proj.vy = -4.9;
          wz.proj.rot = 0;
        }
      } else if (wz.stage === 'throw_balloon') {
        stepThrowRecovery(w, wz);
        if (wz.proj.active) {
          wz.proj.x += wz.proj.vx;
          wz.proj.y += wz.proj.vy;
          wz.proj.vy += GRAVITY;
          wz.proj.rot += 0.14;
          var fY = pitFloorY(wz.proj.x);
          var vdx = wz.proj.x - v.x;
          var vdy = wz.proj.y - (v.y - 10);
          if (wz.proj.y >= fY - 6 || (vdx * vdx + vdy * vdy <= 22 * 22)) {
            wz.proj.active = false;
            fluidDeposit(wz.proj.x, wz.proj.y - 8, 130 * FG_MAX);
            wz.settledTicks = 0;
            spawnWaterSplash(wz.proj.x, wz.proj.y - 4, 20, 1.35);
            wz.stage = 'fill_and_drown';
            wz.stageTick = 0;
          }
        }
      } else if (wz.stage === 'fill_and_drown') {
        stepThrowRecovery(w, wz);
        var vSurf = fluidSampleSurfaceY(v.x);
        if (v.active && v.phase === 'idle' && vSurf <= v.y - 10) {
          v.phase = 'hold_breath';
          wz.victimBreath = 300;
          spawnWaterSplash(v.x, vSurf, 8, 0.75);
        }
        if (v.active && v.phase === 'hold_breath') {
          wz.victimBreath = Math.max(0, wz.victimBreath - 3);
          if (wz.stageTick % 12 === 0 && vSurf < v.y - 4) {
            spawnWaterBubble(v.x + v.facing * 3, v.y - 14, vSurf);
          }
          if (wz.victimBreath <= 0) {
            v.phase = 'drown';
            wz.victimDrownTick = 0;
            v.vx = 0;
            v.vy = 0.2;
          }
        }
        if (v.active && v.phase === 'drown') {
          // Sinks continuously past pit floor and disappears behind terrain
          wz.victimDrownTick++;
          v.vx *= 0.8;
          v.vy = v.vy * 0.8 + 0.3;
          v.y += v.vy;
          if (wz.victimDrownTick % 4 === 0 && v.y < pitRockY(v.x) + 18) {
            spawnWaterBubble(v.x + v.facing * 3, v.y - 12, vSurf);
          }
          if (wz.victimDrownTick >= 68 || v.y > pitRockY(v.x) + 46) {
            v.active = false;
            state.pauseTicks = 22;
          }
        }
      }
    }
  }

  /* ---- Wind Zone Simulation (map_zones.lua: Var 1 Helicopter no wiggle, Var 2 WA Jetpack worm) ---- */
  function stepWindZoneScenario() {
    var wnv = WIND_ZONE_VARIATIONS[state.varIndex % WIND_ZONE_VARIATIONS.length];
    var wnz = state.windZone;

    if (wnv.kind === 'heli') {
      var h = state.heli;
      if (!h.active) return;
      h.frame = (h.frame + 1) % 3;
      var inZone = (h.x >= wnz.zoneX1 && h.x <= wnz.zoneX2 && h.y >= wnz.zoneY1 && h.y <= wnz.zoneY2);
      if (inZone) {
        wnz.inZoneTicks++;
        var ax = GRAVITY * wnz.push * wnz.dx;
        var fightThrottle = wnv.facing * 0.25;
        h.vx += fightThrottle + ax;
        h.vx = Math.max(0.65, Math.min(1.55, h.vx));
        h.vy = 0; // steady altitude, no artificial sine wiggle
        h.angle += (wnv.facing * 20 - h.angle) * 0.14;
      } else {
        h.vx += (wnv.baseVx - h.vx) * 0.10;
        h.vy = 0;
        h.angle += (wnv.facing * 9 - h.angle) * 0.14;
      }
      h.x += h.vx;
      h.y += h.vy;
      h.speed = inZone ? 10.5 : Math.abs(h.vx) * 1.6;
      h.flow += Math.max(2, h.speed);
      if (h.x >= wnv.exitX) {
        h.active = false;
        state.pauseTicks = 20;
      }
      return;
    }

    // Var 2: Physics-accurate WA Jetpack worm flying into the Wind Zone
    var w = state.worm;
    var jt = wnz.jet;
    if (!jt.active) return;
    jt.tick++;

    if (jt.stage === 'takeoff') {
      w.phase = 'jetpack';
      jt.thrustUp = true;
      jt.thrustHoriz = (jt.tick >= 12);
      w.vy += GRAVITY - 0.42;
      if (jt.thrustHoriz) w.vx = Math.min(3.2, (w.vx + 0.22) * 0.98);
      if (w.vy < -2.6) w.vy = -2.6;
      w.x += w.vx;
      w.y += w.vy;
      if (w.y <= 126) {
        jt.stage = 'fly';
        jt.tick = 0;
      }
    } else if (jt.stage === 'fly') {
      var jIn = (w.x >= wnz.zoneX1 && w.x <= wnz.zoneX2 && (w.y - 12) >= wnz.zoneY1 && (w.y - 12) <= wnz.zoneY2);
      // WA Jetpack hover thrust pulses UP whenever falling below target cruise height
      jt.thrustUp = (w.vy > -0.35 && w.y > 118) || (w.y > 142);
      jt.thrustHoriz = true;
      w.vy += GRAVITY + (jt.thrustUp ? -0.44 : 0);
      w.vx = (w.vx + 0.225) * 0.96;
      if (jIn) {
        // map_zones.lua: ax = g * push * dx
        w.vx += GRAVITY * wnz.push * wnz.dx;
        w.vy += GRAVITY * wnz.push * wnz.dy;
        if (w.vx < 0.45) w.vx = 0.45;
      }
      if (w.vx > 3.2) w.vx = 3.2;
      if (w.vy < -2.8) w.vy = -2.8;
      if (w.vy > 2.8) w.vy = 2.8;
      w.x += w.vx;
      w.y += w.vy;
      if (w.x >= wnv.exitX - 38) {
        jt.stage = 'land';
        jt.tick = 0;
      }
    } else if (jt.stage === 'land') {
      jt.thrustUp = (w.vy > 1.4);
      jt.thrustHoriz = false;
      w.vx *= 0.92;
      w.vy += GRAVITY + (jt.thrustUp ? -0.38 : 0);
      w.x += w.vx;
      w.y += w.vy;
      if (w.y >= FLOOR_Y) {
        w.y = FLOOR_Y;
        w.vx = 0;
        w.vy = 0;
        w.phase = 'idle';
        jt.thrustUp = false;
        jt.thrustHoriz = false;
        jt.stage = 'done';
        jt.tick = 0;
      }
    } else if (jt.stage === 'done') {
      if (jt.tick >= 24) {
        state.pauseTicks = 20;
      }
    }
  }

  /* ---- Low Gravity Zone Simulation (map_zones.lua: effective gravity = g * z.keep) ---- */
  function stepLowGravityScenario(w) {
    var lgv = LOW_GRAV_VARIATIONS[state.varIndex % LOW_GRAV_VARIATIONS.length];
    var lg = state.lowGrav;

    if (w.phase === 'walk') {
      stepWalkCycle(w);
      var fadeEdge = lgv.facing > 0 ? (w.x - (PLAT_LEFT + 14)) : ((PLAT_RIGHT - 14) - w.x);
      w.alpha = Math.min(1, Math.max(0, fadeEdge / 32));
      var reachJump = lgv.facing > 0 ? (w.x >= lgv.jumpAtX) : (w.x <= lgv.jumpAtX);
      if (reachJump) {
        w.alpha = 1;
        w.phase = 'jump_prep';
        w.prepTick = 0;
      }
    } else if (w.phase === 'jump_prep') {
      w.prepTick++;
      if (w.prepTick >= 10) {
        w.phase = 'jump_air';
        w.vx = lgv.jumpVx;
        w.vy = lgv.jumpVy;
        w.lnkTick = -1;
      }
    } else if (w.phase === 'jump_air') {
      var inZone = (w.x >= lg.zoneX1 && w.x <= lg.zoneX2 && (w.y - 12) >= lg.zoneY1 && (w.y - 12) <= lg.zoneY2);
      lg.inZone = inZone;
      if (inZone && !lg.wasInZone) {
        lg.wasInZone = true;
        for (var i = 0; i < 8; i++) {
          spawnSpark(w.x + rand(-6, 6), w.y - 10, rand(-0.8, 0.8), rand(-1.8, -0.4), 156, 196, 255, Math.floor(rand(14, 24)), rand(2.2, 3.6), -0.02);
        }
      }
      var effG = inZone ? (GRAVITY * lg.keep) : GRAVITY;
      w.x += w.vx;
      w.y += w.vy;
      w.vy += effG;

      if (w.lnkTick < 0 && w.vy >= -0.6) w.lnkTick = 0;
      else if (w.lnkTick >= 0 && w.lnkTick < 14) w.lnkTick++;

      if (w.vy > 0 && w.y >= FLOOR_Y) {
        w.y = FLOOR_Y;
        w.vx = 0;
        w.vy = 0;
        for (var d = 0; d < 6; d++) {
          spawnSmokePuff(w.x + rand(-8, 8), FLOOR_Y - 2, rand(-1.2, 1.2), rand(-0.9, -0.2), 225, 16, 4.5, 11, 0.5);
        }
        w.phase = 'walk_out';
        w.walkStartX = w.x;
        w.walkPhase = 0;
      }
    } else if (w.phase === 'walk_out') {
      stepWalkCycle(w);
      var ed = lgv.facing > 0 ? ((PLAT_RIGHT - 16) - w.x) : (w.x - (PLAT_LEFT + 16));
      if (ed < 40) w.alpha = Math.max(0, ed / 40);
      if (ed <= 0) {
        w.visible = false;
        w.phase = 'done';
        state.pauseTicks = 20;
      }
    }
  }

  /* ---- Kill the King Simulation (wf-lib/px/lib/king.lua: shoot Map Object King -> 3 enemy defenders surrender) ---- */
  function stepKillTheKingScenario(w) {
    var kv = KTK_VARIATIONS[state.varIndex % KTK_VARIATIONS.length];
    var ktk = state.ktk;
    ktk.stageTick++;

    // Advance defender surrender animations (wsurlnk 10f @ 25fps -> wsurndr 16f @ 25fps loop)
    for (var i = 0; i < ktk.defenders.length; i++) {
      var df = ktk.defenders[i];
      if (df.phase === 'surrender_lnk') {
        df.tick++;
        if (df.tick >= 20) {
          df.phase = 'surrender';
          df.tick = 0;
        }
      } else if (df.phase === 'surrender') {
        df.tick++;
      }
    }

    if (ktk.stage === 'aim_in') {
      // wbazlnk: 7 frames @ 25 fps = 14 ticks
      w.phase = 'baz_lnk';
      if (ktk.stageTick >= 14) {
        ktk.stage = 'aim_hold';
        ktk.stageTick = 0;
        w.phase = 'baz_aim';
      }
    } else if (ktk.stage === 'aim_hold') {
      w.phase = 'baz_aim';
      // WA wbaz 32-frame sheet: 0 = down, 16 = horizontal, 31 = up. Aim UP to ~22 deg -> frame 20
      ktk.aimFrame = Math.round(16 + Math.min(1, ktk.stageTick / 14) * 4);
      if (ktk.stageTick >= 22) {
        ktk.stage = 'missile_fly';
        ktk.stageTick = 0;
        ktk.missile.active = true;
        ktk.missile.x = w.x + kv.attackerFacing * 14;
        ktk.missile.y = w.y - 16;
        ktk.missile.vx = kv.shotVx;
        ktk.missile.vy = kv.shotVy;
        spawnSmokePuff(ktk.missile.x, ktk.missile.y, -kv.attackerFacing * 0.8, -0.5, 235, 18, 5, 14, 0.65);
      }
    } else if (ktk.stage === 'missile_fly') {
      if (ktk.stageTick >= 10) w.phase = 'idle';
      var ms = ktk.missile;
      if (ms.active) {
        ms.x += ms.vx;
        ms.y += ms.vy;
        ms.vy += GRAVITY;
        if (state.tick % 2 === 0) {
          spawnSmokePuff(ms.x, ms.y, rand(-0.3, 0.3), rand(-0.4, 0.1), 232, 16, 4, 11, 0.55);
        }
        var dx = ms.x - ktk.king.x;
        var dy = ms.y - (ktk.king.y - 28);
        if (Math.abs(dx) <= 24 && Math.abs(dy) <= 30) {
          ms.active = false;
          ktk.king.active = false;
          state.explosion.active = true;
          state.explosion.x = ktk.king.x;
          state.explosion.y = ktk.king.y - 26;
          state.explosion.tick = 0;
          for (var s = 0; s < 18; s++) {
            var a = rand(0, Math.PI * 2);
            var sp = rand(1.6, 5.2);
            spawnSpark(ktk.king.x, ktk.king.y - 30, Math.cos(a) * sp, Math.sin(a) * sp - 1.5, 255, Math.floor(rand(195, 235)), 50, Math.floor(rand(20, 36)), rand(2.4, 4.4), 0.14);
          }
          for (var j = 0; j < ktk.defenders.length; j++) {
            ktk.defenders[j].phase = 'surrender_lnk';
            ktk.defenders[j].tick = 0;
          }
          ktk.stage = 'surrender';
          ktk.stageTick = 0;
        }
      }
    } else if (ktk.stage === 'surrender') {
      w.phase = 'idle';
      if (ktk.stageTick >= 96) {
        state.pauseTicks = 22;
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

    var innerFrame = s.bloodLevel >= 2 ? 4 : 3;
    ctx.drawImage(sheet, 0, innerFrame * 220, 220, 220, Math.round(s.x - half), Math.round(s.y - half), drawSize, drawSize);

    var outerFrame = s.bloodLevel;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);
    ctx.drawImage(sheet, 0, outerFrame * 220, 220, 220, -half, -half, drawSize, drawSize);
    ctx.restore();
  }

  function drawPortalQuad(x, y, colour, flash, angle) {
    var img = colour === 1 ? imgs.portal_orange : imgs.portal_blue;
    if (!img) return;
    var rot = angle || 0;
    var pulse = 1 + Math.sin(state.tick * 0.18 + colour * 2) * 0.04 + (flash > 0 ? (flash / 14) * 0.14 : 0);
    var pw = 34 * pulse;
    var ph = 86 * pulse;
    var glows = colour === 1 ? glowCanvases.orange : glowCanvases.blue;

    if (glows.length > 0) {
      ctx.save();
      ctx.translate(Math.round(x), Math.round(y));
      if (rot) ctx.rotate(rot);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 + (flash > 0 ? (flash / 14) * 0.45 : 0);
      var haloW = 74 * pulse;
      var haloH = 120 * pulse;
      ctx.drawImage(glows[1], Math.round(-haloW * 0.5), Math.round(-haloH * 0.5), haloW, haloH);
      if (flash > 0) {
        var burstSz = 88 + flash * 3.5;
        ctx.globalAlpha = Math.min(1, flash / 10);
        ctx.drawImage(glows[0], Math.round(-burstSz * 0.5), Math.round(-burstSz * 0.5), burstSz, burstSz);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (rot) ctx.rotate(rot);
    ctx.drawImage(img, Math.round(-pw * 0.5), Math.round(-ph * 0.5), pw, ph);
    ctx.restore();
  }

  function drawSentryBase() {
    var s = state.sentry;
    if (!s.active || !imgs.sentry_base) return;
    // Matches turret.lua line 718: BASE:put(s.x + 1, s.y - 9, 64, 64)
    ctx.drawImage(imgs.sentry_base, Math.round(s.x + 1 - 32), Math.round(s.y - 9 - 32), 64, 64);
  }

  function drawSentryHeadAndFX() {
    var s = state.sentry;
    if (!s.active) return;

    // 1. Ejected brass shell casings (behind turret head, in front of terrain)
    if (imgs.sentry_casing && state.casings.length > 0) {
      for (var ci = 0; ci < state.casings.length; ci++) {
        var c = state.casings[ci];
        var cf = c.age % 16;
        ctx.drawImage(imgs.sentry_casing, 0, cf * 60, 60, 60, Math.round(c.x - 30), Math.round(c.y - 30), 60, 60);
      }
    }

    // 2. Rotating gun head (turret.lua lines 719-738)
    var hx = s.x;
    var hy = s.y - 22;
    var drawDeg = (90 - s.angle + 360) % 360;
    var r = drawDeg * (Math.PI / 180);
    var pose = s.phase === 'firing' ? (1 + (Math.floor(s.anim / 3) % 2)) : 0;
    var gunSheet = s.team === 'blue' ? (tintedSentryGuns.blue || imgs.sentry_gun) : (tintedSentryGuns.red || imgs.sentry_gun);

    if (gunSheet) {
      ctx.save();
      ctx.translate(Math.round(hx), Math.round(hy));
      ctx.rotate(r);
      // Mirror vertically when aiming left so turret stays right-side up!
      if (s.angle > 180) {
        ctx.scale(1, -1);
      }
      ctx.drawImage(gunSheet, 0, pose * 144, 144, 144, -72, -72, 144, 144);

      // Muzzle flare (turret_flare.png frame 1, clean alpha transparency!)
      if (s.flareTicks > 0 && imgs.sentry_flare) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(imgs.sentry_flare, 0, 144, 144, 144, -72, -72, 144, 144);
      }
      ctx.restore();
    }

    // 4. Status LED light (turret.lua lines 688-695, 735-738)
    var ledColor = '#30ff50'; // ready green
    var blink = true;
    if (s.disabled) {
      ledColor = '#282828'; // EMP off
      blink = false;
    } else if (s.phase === 'lock' || s.phase === 'firing') {
      ledColor = '#ff3030'; // tracking/firing red
    }
    var dim = blink && (state.tick % 24 >= 12);
    var lx = hx + (-7 * Math.cos(r) + 3 * Math.sin(r));
    var ly = hy + (-7 * Math.sin(r) - 3 * Math.cos(r)) - 4;
    ctx.save();
    ctx.globalAlpha = dim ? 0.45 : 1;
    ctx.fillStyle = ledColor;
    ctx.beginPath();
    ctx.arc(Math.round(lx), Math.round(ly), 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMines() {
    if (state.mines.length === 0) return;
    for (var i = 0; i < state.mines.length; i++) {
      var m = state.mines[i];
      var mAlpha = m.alpha !== undefined ? m.alpha : 1;
      if (mAlpha <= 0.01) continue;
      // Armed/triggered mine blinks rapidly; idle mines blink steadily until disabled
      var blinkingOn;
      if (m.disabled) {
        blinkingOn = false;
      } else if (m.armed) {
        blinkingOn = ((state.tick % 8) < 4);
      } else {
        blinkingOn = (((state.tick + m.blinkOffset) % 22) < 9);
      }
      var sheet = blinkingOn ? imgs.mineon : imgs.mineoff;
      if (!sheet) continue;
      ctx.save();
      ctx.globalAlpha = mAlpha;
      ctx.translate(Math.round(m.x), Math.round(m.y));
      if (m.rot) {
        ctx.rotate(m.rot);
      }
      ctx.drawImage(sheet, 0, 0, 60, 60, -30, -30, 60, 60);
      ctx.restore();
    }
  }

  function drawBowlingBall() {
    var b = state.bowl.ball;
    if (!state.bowl.active || !b.active || !imgs.bowling_ball) return;
    // Matches bowling_balls.lua SPRITE_DROP = 4
    ctx.save();
    ctx.translate(Math.round(b.x), Math.round(b.y + 4));
    ctx.rotate(b.rot);
    ctx.drawImage(imgs.bowling_ball, -30, -30, 60, 60);
    ctx.restore();
  }

  function drawTrampolines() {
    if (state.trampolines.length === 0) return;
    for (var i = 0; i < state.trampolines.length; i++) {
      var tr = state.trampolines[i];
      var isSprung = tr.jumpTicks > 0;
      var img = isSprung ? (imgs.jumptramp || imgs.tramp) : imgs.tramp;
      if (!img) continue;
      // Align bottom of 70x32 (idle) / 70x34 (sprung) sprite right onto FLOOR_Y
      var dw = img.width || 70;
      var dh = img.height || 32;
      ctx.drawImage(img, Math.round(tr.x - dw * 0.5), Math.round(tr.y - dh + 4), dw, dh);
    }
  }

  // Exact emp_limited.lua expanding glow circle (lines 133-144)
  function drawEmpFlash() {
    if (!state.emp.active || !imgs.emp_flash) return;
    var n = state.emp.age;
    var alpha = Math.max(0, (255 - n * 2.6) / 255);
    if (alpha <= 0.01) return;
    var factor = 0.5 + 0.25 * Math.min(n, 31) + 0.075 * Math.max(0, n - 31);
    var r = 128 * factor;
    var x = state.emp.x;
    var y = state.emp.y;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(imgs.emp_flash, x - r, y - r, r * 2, r * 2);
    if (tintedEmpCyan) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * 0.72;
      ctx.drawImage(tintedEmpCyan, x - r, y - r, r * 2, r * 2);
    }
    ctx.restore();
  }

  function drawHitFlashes() {
    if (!imgs.uzihit || state.hitFlashes.length === 0) return;
    for (var i = 0; i < state.hitFlashes.length; i++) {
      var hf = state.hitFlashes[i];
      var frame = Math.min(9, hf.age);
      ctx.drawImage(imgs.uzihit, 0, frame * 60, 60, 60, Math.round(hf.x - 30), Math.round(hf.y - 30), 60, 60);
    }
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

  function drawWAExplosion() {
    var ex = state.explosion;
    if (!ex.active) return;
    var t = ex.tick;

    if (imgs.elipse50) {
      var ef = Math.floor(t / 2);
      if (ef < 20) {
        ctx.drawImage(imgs.elipse50, 0, ef * 150, 150, 150, Math.round(ex.x - 75), Math.round(ex.y - 75), 150, 150);
      }
    }
    if (imgs.circle50) {
      var cf = Math.floor(t / 2);
      if (cf < 8) {
        ctx.drawImage(imgs.circle50, 0, cf * 100, 100, 100, Math.round(ex.x - 50), Math.round(ex.y - 50), 100, 100);
      }
    }
    if (imgs.expow) {
      var pf = Math.floor(t / 2);
      if (pf < 12) {
        ctx.drawImage(imgs.expow, 0, pf * 60, 60, 60, Math.round(ex.x - 30), Math.round(ex.y - 34), 60, 60);
      }
    }
  }

  function zoneHash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  /* ---- Respawn Zone (zone_glow.lua + steel girder) ---- */
  function drawRespawnZoneBehind() {
    var rz = state.respawn;
    if (!rz.active) return;
    var x1 = rz.zoneX1, y1 = rz.zoneY1;
    var zw = rz.zoneX2 - x1, zh = rz.zoneY2 - y1;
    var dt = state.tick - rz.flashTick;
    var flashAdd = (dt >= 0 && dt < 25) ? (0x90 * (1 - dt / 25)) : 0;
    var baseA = (0x38 + 0x14 * Math.sin(state.tick * 0.05) + flashAdd) / 255;
    if (baseA > 0.92) baseA = 0.92;

    ctx.save();
    ctx.fillStyle = 'rgba(60, 224, 100, ' + baseA.toFixed(3) + ')';
    ctx.fillRect(x1, y1, zw, zh);
    ctx.strokeStyle = 'rgba(92, 245, 132, ' + Math.min(1, baseA + 0.35).toFixed(3) + ')';
    ctx.lineWidth = 2;
    ctx.strokeRect(x1 + 1, y1 + 1, zw - 2, zh - 2);

    // Rising additive green motes (zone_glow.lua)
    var mote = tintedMoteGreen || imgs.zone_mote;
    if (mote) {
      ctx.globalCompositeOperation = 'lighter';
      for (var k = 0; k < 9; k++) {
        var h1 = zoneHash(k * 3 + 1);
        var h2 = zoneHash(k * 3 + 2);
        var speed = 0.45 + 0.55 * h2;
        var travel = (h1 * zh + state.tick * speed) % zh;
        var my = rz.zoneY2 - travel;
        var mx = x1 + h2 * zw + 4 * Math.sin(state.tick * 0.02 + k);
        var fade = Math.min(1, Math.min(travel / 14, (zh - travel) / 16));
        var sz = 10 + 8 * zoneHash(k * 3 + 3);
        ctx.globalAlpha = 0.55 * fade;
        ctx.drawImage(mote, mx - sz * 0.5, my - sz * 0.5, sz, sz);
      }
    }
    ctx.restore();
  }

  function drawRespawnGirder() {
    var rz = state.respawn;
    if (!rz.active) return;
    var x1 = rz.girderX1, x2 = rz.girderX2, y = rz.girderY;
    var gw = x2 - x1;
    var gh = 13;
    ctx.save();
    // Authentic WA steel girder beam with top/bottom flanges and diagonal cross-bracing
    ctx.fillStyle = '#3b424d';
    ctx.fillRect(x1, y, gw, gh);
    ctx.fillStyle = '#8b96a6';
    ctx.fillRect(x1, y, gw, 3);
    ctx.fillStyle = '#c8d2de';
    ctx.fillRect(x1 + 1, y, gw - 2, 1);
    ctx.fillStyle = '#606b7a';
    ctx.fillRect(x1, y + gh - 3, gw, 3);
    ctx.strokeStyle = '#737f90';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var bx = x1 + 6; bx < x2 - 6; bx += 14) {
      ctx.moveTo(bx, y + 3);
      ctx.lineTo(bx + 10, y + gh - 3);
      ctx.moveTo(bx + 10, y + 3);
      ctx.lineTo(bx, y + gh - 3);
    }
    ctx.stroke();
    ctx.strokeStyle = '#20252c';
    ctx.lineWidth = 1;
    ctx.strokeRect(x1 + 0.5, y + 0.5, gw - 1, gh - 1);
    ctx.restore();
  }

  /* ---- Low Gravity Zone (map_zones.lua: blue #3A7BFF field + rising #9CC4FF additive motes) ---- */
  function drawLowGravZone() {
    var lg = state.lowGrav;
    if (!lg.active) return;
    var x1 = lg.zoneX1, y1 = lg.zoneY1;
    var zw = lg.zoneX2 - x1, zh = lg.zoneY2 - y1;
    var pulseA = (0x38 + 0x0A * Math.sin(state.tick * 0.05)) / 255;

    ctx.save();
    ctx.fillStyle = 'rgba(58, 123, 255, ' + pulseA.toFixed(3) + ')';
    ctx.fillRect(x1, y1, zw, zh);
    ctx.strokeStyle = 'rgba(130, 185, 255, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(x1 + 0.5, y1 + 0.5, zw - 1, zh - 1);
    ctx.setLineDash([]);

    var mote = tintedMoteBlue || imgs.zone_mote;
    if (mote) {
      ctx.globalCompositeOperation = 'lighter';
      for (var k = 0; k < 16; k++) {
        var h1 = zoneHash(k * 5 + 11);
        var h2 = zoneHash(k * 5 + 12);
        var speed = 0.55 + 0.75 * h2;
        var travel = (h1 * zh + state.tick * speed) % zh;
        var my = lg.zoneY2 - travel;
        var mx = x1 + h2 * zw + 4 * Math.sin(state.tick * 0.02 + k);
        var fade = Math.min(1, Math.min(travel / 18, (zh - travel) / 20));
        var sz = 12 + 10 * zoneHash(k * 5 + 13);
        ctx.globalAlpha = 0.62 * fade;
        ctx.drawImage(mote, mx - sz * 0.5, my - sz * 0.5, sz, sz);
      }
    }
    ctx.restore();
  }

  /* ---- Wind Zone (map_zones.lua: deterministic hashed wavy white streaks) ---- */
  function drawWindZone() {
    var wnz = state.windZone;
    if (!wnz.active) return;
    var x1 = wnz.zoneX1, y1 = wnz.zoneY1;
    var zw = wnz.zoneX2 - x1, zh = wnz.zoneY2 - y1;
    var dx = wnz.dx, dy = wnz.dy;
    var px = -dy, py = dx;
    var cx = x1 + zw * 0.5, cy = y1 + zh * 0.5;
    var span = Math.abs(dx) * zw + Math.abs(dy) * zh;
    var perpSpan = Math.abs(px) * zw + Math.abs(py) * zh;

    ctx.save();
    ctx.fillStyle = 'rgba(205, 232, 255, 0.14)';
    ctx.fillRect(x1, y1, zw, zh);
    ctx.strokeStyle = 'rgba(220, 240, 255, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(x1 + 0.5, y1 + 0.5, zw - 1, zh - 1);
    ctx.setLineDash([]);

    // Clip wind streaks neatly to the wind zone rectangle
    ctx.beginPath();
    ctx.rect(x1, y1, zw, zh);
    ctx.clip();
    ctx.lineCap = 'round';

    for (var k = 0; k < 22; k++) {
      var h1 = zoneHash(k * 7 + 3);
      var h2 = zoneHash(k * 7 + 4);
      var h3 = zoneHash(k * 7 + 5);
      var len = 40 + 40 * h1;
      var speed = (2 + 4 * h2) * (0.5 + wnz.push);
      var travel = (h3 * (span + len) + state.tick * speed) % (span + len);
      var head = -span * 0.5 + travel;
      var side = (h1 - 0.5) * (perpSpan - 16);
      var wave = 3.5 + 3.5 * h2;
      var endFade = Math.min(1, Math.min(travel / 28, (span + len - travel) / 28));
      var alpha = (200 / 255) * endFade * (0.55 + 0.45 * h3);
      if (alpha <= 0.03) continue;

      ctx.strokeStyle = 'rgba(242, 250, 255, ' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.4 + h3 * 0.9;
      ctx.beginPath();
      for (var s = 0; s <= 6; s++) {
        var along = head - (s / 6) * len;
        var off = side + wave * Math.sin(along * 0.04 + k);
        var sx = cx + dx * along + px * off;
        var sy = cy + dy * along + py * off;
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRespawnBazooka() {
    var rz = state.respawn;
    if (!rz.active || rz.kind !== 'bazooka') return;
    var att = rz.attacker;
    if (att.active) {
      if (att.phase === 'baz_lnk') {
        var blf = Math.min(6, Math.floor(att.tick / 2));
        drawWormSprite(imgs.wbazlnk || imgs.wbrth1, blf, att.x, att.y, att.facing, 1);
      } else if (att.phase === 'baz_aim') {
        drawWormSprite(imgs.wbaz || imgs.wbrth1, att.aimFrame, att.x, att.y, att.facing, 1);
      } else {
        var bf = pingpongFrame(state.tick, 3, 20);
        drawWormSprite(imgs.wbrth1 || imgs.wwalk, bf, att.x, att.y, att.facing, 1);
      }
    }
    var ms = rz.missile;
    if (ms.active && imgs.missile) {
      var mAngle = Math.atan2(ms.vx, -ms.vy);
      if (mAngle < 0) mAngle += Math.PI * 2;
      var mf = Math.round((mAngle / (Math.PI * 2)) * 32) % 32;
      ctx.drawImage(imgs.missile, 0, mf * 60, 60, 60, Math.round(ms.x - 30), Math.round(ms.y - 30), 60, 60);
    }
  }

  /* ---- Water Zone (wf-lib/water_zones/lib/water_render.lua + wf-lib/px/lib/oil_drums.lua) ---- */
  function clipToOpenAirAbovePit() {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, PLAT_Y);
    ctx.lineTo(PLAT_RIGHT, PLAT_Y);
    for (var x = PLAT_RIGHT; x >= PLAT_LEFT; x -= 4) {
      ctx.lineTo(x, pitRockY(x) + 1);
    }
    ctx.lineTo(0, PLAT_Y);
    ctx.closePath();
    ctx.clip();
  }

  function drawWaterDrum() {
    var wz = state.waterZone;
    if (!wz.active || !wz.barrel.active) return;
    var bx = wz.barrel.x;
    var by = wz.barrel.y - 12;
    var a = state.tick * 0.02;
    // wf-lib/px/lib/oil_drums.lua: icy1 body sheet (90x90 x 20f) tinted 0x5872FF
    var drum = tintedWaterDrum || imgs.water_drum;
    if (drum) {
      var df = Math.floor((a % 1) * 20) % 20;
      ctx.drawImage(drum, 0, df * 90, 90, 90, Math.round(bx - 45), Math.round(by - 45), 90, 90);
    }
    // 3 untinted water_bubble.png (12x12 x 4f) orbiting inside the drum's glass
    var bSheet = imgs.water_bubble;
    if (bSheet) {
      var specs = [
        { ox: -4, oy: 4, sc: 0.85, alpha: 225 / 255, p: a * 1.4, rx: 2.0, ry: 5.0 },
        { ox: 3, oy: -1, sc: 0.70, alpha: 215 / 255, p: a * 1.9 + 0.35, rx: 2.5, ry: 4.5 },
        { ox: -1, oy: -6, sc: 0.60, alpha: 200 / 255, p: a * 2.3 + 0.70, rx: 1.5, ry: 3.5 }
      ];
      ctx.save();
      for (var i = 0; i < specs.length; i++) {
        var sp = specs[i];
        var ex = bx + sp.ox + Math.cos(a * 4) * sp.rx;
        var ey = by + sp.oy + Math.sin(a * 3) * sp.ry;
        var fr = Math.floor((((sp.p % 1) + 1) % 1) * 4) % 4;
        var sz = 12 * sp.sc;
        ctx.globalAlpha = sp.alpha;
        ctx.drawImage(bSheet, 0, fr * 12, 12, 12, Math.round(ex - sz * 0.5), Math.round(ey - sz * 0.5), sz, sz);
      }
      ctx.restore();
    }
  }

  function drawBreathBar(wx, wy, breath) {
    if (breath <= 0 || breath >= 300) return;
    var bf = Math.max(0, Math.min(1, breath / 300));
    var cx = Math.round(wx);
    var cy = Math.round(wy - WORM_FEET_OFFSET - 17);
    // Exact water_render.lua draw_breath_bars geometry & colors (24x6 border, 22x4 track/fill)
    ctx.fillStyle = 'rgba(8, 16, 32, 0.847)';
    ctx.fillRect(cx - 12, cy - 3, 24, 6);
    ctx.fillStyle = 'rgba(20, 36, 58, 0.847)';
    ctx.fillRect(cx - 11, cy - 2, 22, 4);
    var fw = Math.max(1, Math.round(22 * bf));
    if (bf > 0.5) {
      ctx.fillStyle = '#40D8FF';
    } else if (bf > 0.25) {
      ctx.fillStyle = '#FFC830';
    } else {
      ctx.fillStyle = (Math.floor(state.tick * 0.25) % 2 === 0) ? '#FF3838' : '#FF8888';
    }
    ctx.fillRect(cx - 11, cy - 2, fw, 4);
  }

  // Drawn BEHIND terrainPitCanvas so rock & snow/grass rim always sit cleanly in front of water
  function drawWaterZoneFluid() {
    var wz = state.waterZone;
    if (!wz.active) return;

    ctx.save();
    var waveSheet = tintedWaterWave || imgs.water_wave;
    var rowPhase = (wz.wavePhase + 0.35) % 1;
    var waveFrame = Math.floor(rowPhase * 16) % 16;
    var waveShift = (rowPhase * 48) % 48;

    var colTopY = new Float32Array(FG_COLS);
    var colDepth = new Float32Array(FG_COLS);
    var cx, cy, lv, cellBot, topY;
    for (cx = 0; cx < FG_COLS; cx++) {
      colTopY[cx] = -1;
      colDepth[cx] = 0;
      for (cy = 0; cy < FG_ROWS; cy++) {
        lv = fgLevel[cy * FG_COLS + cx];
        if (lv >= FG_MIN_DRAW) {
          cellBot = (cy + 1) * FG_CELL;
          topY = cellBot - lv * 0.5;
          if (colTopY[cx] < 0) colTopY[cx] = topY;
          colDepth[cx] += lv * 0.5;
        }
      }
    }

    for (cy = 0; cy < FG_ROWS; cy++) {
      for (cx = 0; cx < FG_COLS; cx++) {
        lv = fgLevel[cy * FG_COLS + cx];
        if (lv < FG_MIN_DRAW) continue;
        var x0 = cx * FG_CELL;
        var yBot = (cy + 1) * FG_CELL;
        var yTop = yBot - lv * 0.5;
        var isWaterfall = (cy + 1 < FG_ROWS) && !fgSolid[(cy + 1) * FG_COLS + cx] && fgLevel[(cy + 1) * FG_COLS + cx] < FG_MAX;
        if (isWaterfall) {
          ctx.fillStyle = 'rgba(142, 155, 255, 0.80)'; // theme.waterfall 0xCC8E9BFF
          ctx.fillRect(x0, yTop, FG_CELL, yBot - yTop);
        } else {
          var hasWave = (colDepth[cx] >= 10 && colTopY[cx] >= 0);
          var bodyStart = hasWave ? Math.max(yTop, colTopY[cx] + 16) : yTop;
          if (yBot > bodyStart) {
            ctx.fillStyle = 'rgba(124, 136, 242, 0.83)'; // theme.body 0xD47C88F2
            ctx.fillRect(x0, bodyStart, FG_CELL, yBot - bodyStart);
          }
        }
      }
    }

    if (waveSheet) {
      ctx.globalAlpha = 0xD4 / 255; // theme.wave_front 0xD4838FFF
      for (cx = 0; cx < FG_COLS; cx++) {
        if (colTopY[cx] < 0 || colDepth[cx] < 10) continue;
        var wx0 = cx * FG_CELL;
        var wy0 = colTopY[cx];
        var uPx = ((wx0 + waveShift) % 48 + 48) % 48;
        var srcX = Math.floor((uPx / 48) * 64);
        var srcW = Math.max(1, Math.min(64 - srcX, Math.ceil((FG_CELL / 48) * 64)));
        var drawH = Math.min(16, colDepth[cx]);
        var srcH = Math.max(1, Math.round((drawH / 16) * 24));
        ctx.drawImage(waveSheet, srcX, waveFrame * 24, srcW, srcH, wx0, Math.round(wy0), FG_CELL, drawH);
      }
    }
    ctx.restore();
  }

  // Drawn IN FRONT of terrain: bubbles, splash globs, thrown projectile, and breath bars
  function drawWaterZoneOverlay() {
    var wz = state.waterZone;
    if (!wz.active) return;

    var bSheet = tintedWaterBubble || imgs.water_bubble;
    if (bSheet && wz.bubbles.length > 0) {
      ctx.save();
      clipToOpenAirAbovePit();
      for (var bi = 0; bi < wz.bubbles.length; bi++) {
        var b = wz.bubbles[bi];
        var bAlpha = Math.max(0, 1 - b.age / b.life);
        ctx.globalAlpha = bAlpha * 0.94;
        ctx.drawImage(bSheet, 0, b.frame * 12, 12, 12, Math.round(b.x - 6), Math.round(b.y - 6), 12, 12);
      }
      ctx.restore();
    }

    var gImg = tintedWaterGlob || imgs.water_glob;
    if (gImg && wz.globs.length > 0) {
      for (var gi = 0; gi < wz.globs.length; gi++) {
        var g = wz.globs[gi];
        var gAlpha = Math.max(0, 1 - g.age / g.life);
        ctx.save();
        ctx.globalAlpha = gAlpha * 0.9;
        ctx.drawImage(gImg, Math.round(g.x - g.size), Math.round(g.y - g.size), g.size * 2, g.size * 2);
        ctx.restore();
      }
    }

    var pr = wz.proj;
    if (pr.active) {
      ctx.save();
      ctx.translate(Math.round(pr.x), Math.round(pr.y));
      ctx.rotate(pr.rot);
      if (pr.kind === 'balloon') {
        ctx.fillStyle = 'rgba(68, 156, 255, 0.94)';
        ctx.beginPath();
        ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(210, 240, 255, 0.9)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(-2, -2.2, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#4e6e32';
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#233315';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = '#c8c8c8';
        ctx.fillRect(-2, -7.5, 4, 3);
      }
      ctx.restore();
    }

    // Breath timer bars (water_render.lua)
    if (wz.stage === 'hold_breath' && wz.wormBreath > 0 && state.worm.visible) {
      drawBreathBar(state.worm.x, state.worm.y, wz.wormBreath);
    }
    if (state.victim.active && state.victim.phase === 'hold_breath' && wz.victimBreath > 0) {
      drawBreathBar(state.victim.x, state.victim.y, wz.victimBreath);
    }
  }

  function drawSwimSuitRing() {
    var wz = state.waterZone;
    var w = state.worm;
    if (state.mode !== 'water_zone' || !wz.swimSuit || !w.visible || w.alpha <= 0.01) return;
    if (!imgs.swim_ring) return;
    ctx.save();
    ctx.globalAlpha = w.alpha * 0.92;
    ctx.drawImage(imgs.swim_ring, Math.round(w.x - 25), Math.round(w.y - WORM_FEET_OFFSET - 25), 50, 50);
    ctx.restore();
  }

  /* ---- Kill the King (wf-lib/px/lib/king.lua + king_art.lua: Map Object King 52x56 x 38f @ 25fps + gold glow) ---- */
  function drawKillTheKing() {
    var ktk = state.ktk;
    if (!ktk.active) return;

    // 1. Authentic PX Map Object King (king_blue.png 52x56 x 38f @ 25fps, art faces LEFT, feet_y=55, feet_x={left:27,right:23})
    if (ktk.king.active) {
      var kf = Math.floor(state.tick / 2) % 38;
      var f = ktk.king.facing;
      var feetX = f === 1 ? 23 : 27;
      var cx = ktk.king.x - feetX + 26;
      var cy = ktk.king.y - 55 + 28;

      // Gold pulse glow behind King (king.lua: GLOW_RGB = 0xFFC832, period 150 frames)
      var glow = tintedKingGlow || imgs.king_glow;
      if (glow) {
        var gp = (state.tick % 150) / 150;
        var gAlpha = 0.825 + 0.175 * Math.sin(gp * Math.PI * 2);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = gAlpha * 0.65;
        ctx.translate(Math.round(cx), Math.round(cy));
        if (f > 0) ctx.scale(-1, 1);
        ctx.drawImage(glow, -34, -36, 68, 72);
        ctx.restore();
      }
      if (imgs.king_blue) {
        ctx.save();
        ctx.translate(Math.round(cx), Math.round(cy));
        if (f > 0) ctx.scale(-1, 1);
        ctx.drawImage(imgs.king_blue, 0, kf * 56, 52, 56, -26, -28, 52, 56);
        ctx.restore();
      }
    }

    // 2. 3 enemy defender worms (idle -> wsurlnk 10f @ 25fps -> wsurndr 16f @ 25fps loop)
    for (var i = 0; i < ktk.defenders.length; i++) {
      var df = ktk.defenders[i];
      if (df.phase === 'idle') {
        var bf = pingpongFrame(state.tick + i * 7, 3, 20);
        drawWormSprite(imgs.wbrth1 || imgs.wwalk, bf, df.x, df.y, df.facing, 1);
      } else if (df.phase === 'surrender_lnk') {
        var lf = Math.min(9, Math.floor(df.tick / 2));
        drawWormSprite(imgs.wsurlnk || imgs.wbrth1, lf, df.x, df.y, df.facing, 1);
      } else {
        var sf = Math.floor(df.tick / 2) % 16;
        drawWormSprite(imgs.wsurndr || imgs.wbrth1, sf, df.x, df.y, df.facing, 1);
      }
    }

    // 3. WA Bazooka missile (missile.png 60x60 x 32 angles)
    var ms = ktk.missile;
    if (ms.active && imgs.missile) {
      var mAngle = Math.atan2(ms.vx, -ms.vy);
      if (mAngle < 0) mAngle += Math.PI * 2;
      var mf = Math.round((mAngle / (Math.PI * 2)) * 32) % 32;
      ctx.drawImage(imgs.missile, 0, mf * 60, 60, 60, Math.round(ms.x - 30), Math.round(ms.y - 30), 60, 60);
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

    if (state.mode === 'gravity_gun' && state.gg.showGun) {
      drawWormSprite(imgs.wbrth1 || imgs.wwalk, 0, w.x, w.y, w.facing, w.alpha);
    } else if (state.mode === 'bowling_ball' && state.bowl.stage === 'windup') {
      var bt = state.bowl.stageTick;
      var bbFrame;
      if (bt < 18) {
        bbFrame = Math.min(9, Math.floor(bt / 2));
      } else if (bt < 23) {
        bbFrame = 9;
      } else {
        bbFrame = Math.max(0, 9 - (bt - 23));
      }
      drawWormSprite(imgs.wbblnk || imgs.wbrth1, bbFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'idle') {
      var ibf = pingpongFrame(state.tick, 3, 20);
      drawWormSprite(imgs.wbrth1 || imgs.wwalk, ibf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'walk' || w.phase === 'walk_out') {
      var walkIdx = Math.floor((15 * (w.walkPhase & 65535)) / 65536);
      if (walkIdx > 14) walkIdx = 14;
      drawWormSprite(imgs.wwalk, walkIdx, w.walkStartX, w.y, w.facing, w.alpha);
    } else if (w.phase === 'emp_cast') {
      var ef = Math.min(9, Math.floor(w.prepTick / 2));
      drawWormSprite(imgs.wselbak || imgs.wwalk, ef, w.x, w.y, w.facing, w.alpha);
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
    } else if (w.phase === 'die') {
      // Authentic WA wdie.spr: 60 frames @ 35 fps
      var dieFrame = Math.min(59, Math.floor((w.dieTick * 35) / 50));
      drawWormSprite(imgs.wdie || imgs.wbrth1, dieFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'drown') {
      // Authentic WA wdrown.spr: 10 frames ping-pong @ 25 fps (period 18)
      var drFrame = pingpongFrame(state.waterZone.drownTick, 2, 10);
      drawWormSprite(imgs.wdrown || imgs.wbrth1, drFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'swim') {
      var swSheet = state.waterZone.swimMode === 'swim' ? (imgs.swim_swim || imgs.swim_float) : (imgs.swim_float || imgs.swim_swim);
      var swFrame = Math.floor((state.waterZone.swimPhase % 1) * 20) % 20;
      drawWormSprite(swSheet || imgs.wbrth1, swFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'grn_lnk') {
      var glf = Math.min(9, Math.floor(state.waterZone.stageTick / 2));
      drawWormSprite(imgs.wgrnlnk || imgs.wbrth1, glf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'grn_aim') {
      drawWormSprite(imgs.wthrgrn || imgs.wbrth1, state.waterZone.throwAimFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'grn_throw') {
      drawWormSprite(imgs.wthrow || imgs.wthrgrn, state.waterZone.throwAimFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'grn_back') {
      var gbf = Math.min(9, Math.floor(state.waterZone.throwTick / 2));
      drawWormSprite(imgs.wthrbak || imgs.wbrth1, gbf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'baz_lnk') {
      var blf = Math.min(6, Math.floor(state.ktk.stageTick / 2));
      drawWormSprite(imgs.wbazlnk || imgs.wbrth1, blf, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'baz_aim') {
      drawWormSprite(imgs.wbaz || imgs.wbrth1, state.ktk.aimFrame, w.x, w.y, w.facing, w.alpha);
    } else if (w.phase === 'jetpack') {
      var jt = state.windZone.jet;
      var flmF = Math.floor(state.tick / 5) % 6;
      // WA engine order & pixel offsets (OpenWorms legacy/entities.rs): flames draw BEHIND worm
      if (jt.thrustUp && imgs.wjetflmd) {
        drawWormSprite(imgs.wjetflmd, flmF, w.x - w.facing * 7, w.y + 16, -1, w.alpha);
      }
      if (jt.thrustHoriz && imgs.wjetflmb) {
        drawWormSprite(imgs.wjetflmb, flmF, w.x - w.facing * 14, w.y + 3, w.facing, w.alpha);
      }
      var jSheet = jt.thrustHoriz ? (imgs.wjetfly2 || imgs.wjetfly1) : imgs.wjetfly1;
      drawWormSprite(jSheet || imgs.wbrth1, 0, w.x, w.y, w.facing, w.alpha);
    }
  }

  function drawVictimWorm() {
    var v = state.victim;
    if (!v.active || v.alpha <= 0.01) return;
    if (v.phase === 'idle' || v.phase === 'hold_breath') {
      var bf = pingpongFrame(state.tick, 3, 20);
      drawWormSprite(imgs.wbrth1 || imgs.wwalk, bf, v.x, v.y, v.facing, v.alpha);
    } else if (v.phase === 'drown') {
      var vdf = pingpongFrame(state.waterZone.victimDrownTick, 2, 10);
      drawWormSprite(imgs.wdrown || imgs.wbrth1, vdf, v.x, v.y, v.facing, v.alpha);
    } else if (v.phase === 'pulled' || v.phase === 'held') {
      var hf = Math.floor(state.tick / 3) % 2;
      drawWormSprite(imgs.wflyup, hf, v.x, v.y, v.facing, v.alpha);
    } else if (v.phase === 'hurt_fly') {
      var cycle = (Math.floor(Math.abs(v.x + v.y) / 20)) & 3;
      if (cycle >= 3) cycle = 4 - cycle;
      var flySheet = cycle === 0 ? imgs.wfly1 : (cycle === 1 ? imgs.wfly2 : imgs.wfly3);
      var flyFacing = v.vx >= 0 ? 1 : -1;
      var theta = Math.atan2(Math.abs(v.vx), -v.vy);
      var angleFrame = Math.round((theta / Math.PI) * 31);
      if (angleFrame < 0) angleFrame = 0;
      if (angleFrame > 31) angleFrame = 31;
      drawWormSprite(flySheet, angleFrame, v.x, v.y, flyFacing, v.alpha);
    }
  }

  function drawGravityGun() {
    var gg = state.gg;
    var w = state.worm;
    if (!gg.active || !w.visible || w.alpha <= 0.01) return;

    var rad = gg.aimDeg * (Math.PI / 180);
    var adx = Math.cos(rad);
    var ady = Math.sin(rad);
    var gx = w.x;
    var gy = w.y - WORM_FEET_OFFSET;

    // Only draw the Gravity Gun sprite during aiming, overhead turn, and shooting (never while walking)
    if (gg.showGun) {
      var img = gg.openClaws ? (imgs.gg_aim2 || imgs.gg_aim1) : imgs.gg_aim1;
      if (img) {
        ctx.save();
        ctx.globalAlpha = w.alpha;
        ctx.translate(Math.round(gx), Math.round(gy));
        ctx.rotate(rad);
        if (w.facing < 0) {
          ctx.scale(1, -1);
        }
        ctx.drawImage(img, -35, -35, 70, 70);
        ctx.restore();
      }
    }

    // Golden Zero-Point glow around held/pulled object (and at nozzle + tether only when gun is out)
    var golds = glowCanvases.gold;
    if (golds.length > 0 && (gg.openClaws || gg.throwFlash > 0)) {
      var pulse = 1 + Math.sin(state.tick * 0.4) * 0.1;
      var nx = gx + adx * 24;
      var ny = gy + ady * 24;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (gg.showGun) {
        ctx.globalAlpha = (gg.throwFlash > 0 ? 0.95 : 0.72) * w.alpha;
        var nSz = (gg.throwFlash > 0 ? 64 : 44) * pulse;
        ctx.drawImage(golds[0], Math.round(nx - nSz * 0.5), Math.round(ny - nSz * 0.5), nSz, nSz);
      }

      var tx = null;
      var ty = null;
      if (state.victim.active && (state.victim.phase === 'pulled' || state.victim.phase === 'held')) {
        tx = state.victim.x;
        ty = state.victim.y - WORM_FEET_OFFSET;
      } else if (state.mines.length > 0 && (gg.stage === 'suck' || gg.holding)) {
        tx = state.mines[0].x;
        ty = state.mines[0].y;
      }
      if (tx !== null) {
        ctx.globalAlpha = 0.68 * w.alpha;
        var tSz = 62 * pulse;
        ctx.drawImage(golds[1], Math.round(tx - tSz * 0.5), Math.round(ty - tSz * 0.5), tSz, tSz);
        if (gg.showGun) {
          ctx.strokeStyle = 'rgba(255, 220, 75, 0.55)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  function drawParticles() {
    var i, p, t, alpha, sz, set, glowCanvas;
    for (i = 0; i < state.particles.length; i++) {
      p = state.particles[i];
      t = p.age / p.life;
      if (p.kind === 'glow') {
        set = p.colour === 1 ? glowCanvases.orange : (p.colour === 2 ? glowCanvases.blue : glowCanvases.gold);
        if (!set || set.length === 0) continue;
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
      } else if (p.kind === 'smoke') {
        sz = p.startSize + t * (p.endSize - p.startSize);
        alpha = p.alpha * Math.max(0, 1 - t) * (1 - t * 0.35);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgb(' + p.shade + ',' + p.shade + ',' + p.shade + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 0.5, 0, Math.PI * 2);
        ctx.fill();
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

    // 1. Behind-terrain layer (Saw blade, Sentry base tripod, Map Zones behind terrain)
    if (state.mode === 'saw') {
      drawSawBehindTerrain();
    } else if (state.mode === 'sentry' || state.mode === 'emp') {
      drawSentryBase();
    } else if (state.mode === 'respawn_zone') {
      drawRespawnZoneBehind();
    } else if (state.mode === 'wind_zone') {
      drawWindZone();
    } else if (state.mode === 'low_gravity_zone') {
      drawLowGravZone();
    }

    // 1b. Water Zone submerged/pit worms & fluid grid draw BEHIND terrainPitCanvas
    var wzWormBehind = (state.mode === 'water_zone' && (state.worm.phase === 'drown' || state.worm.phase === 'swim' || state.waterZone.stage === 'hold_breath'));
    if (state.mode === 'water_zone') {
      if (state.victim.active) drawVictimWorm();
      if (wzWormBehind) drawWorm();
      drawWaterZoneFluid();
    }

    // 2. Terrain platform (flat, center-walled Portal, rolling Hill, or concave Pit)
    var terrain = state.mode === 'portal'
      ? terrainPortalCanvas
      : (state.mode === 'bowling_ball'
        ? terrainHillCanvas
        : (state.mode === 'water_zone'
          ? (state.waterZone.kind === 'swim_suit' ? terrainPitWideCanvas : terrainPitCanvas)
          : terrainBaseCanvas));
    if (terrain) {
      ctx.drawImage(terrain, 0, 0);
    }

    // 3. Portals, Respawn Girder, & Water Drum
    if (state.mode === 'portal') {
      drawPortalQuad(state.portal.leftX, state.portal.leftY, state.portal.leftColor, state.portal.entryFlash, state.portal.leftAngle);
      drawPortalQuad(state.portal.rightX, state.portal.rightY, state.portal.rightColor, state.portal.exitFlash, state.portal.rightAngle);
    } else if (state.mode === 'respawn_zone') {
      drawRespawnGirder();
    } else if (state.mode === 'water_zone') {
      drawWaterDrum();
    }

    // 4. Ground objects & actors
    if (state.mode === 'emp' || state.mode === 'gravity_gun' || state.mode === 'bowling_ball') {
      drawMines();
    } else if (state.mode === 'trampoline') {
      drawTrampolines();
    }
    if (state.mode === 'gravity_gun' || state.mode === 'bowling_ball') {
      drawVictimWorm();
    }
    if (!wzWormBehind) {
      drawWorm();
    }
    if (state.mode === 'respawn_zone') {
      drawRespawnBazooka();
    } else if (state.mode === 'water_zone') {
      drawSwimSuitRing();
      drawWaterZoneOverlay();
    } else if (state.mode === 'kill_the_king') {
      drawKillTheKing();
    } else if (state.mode === 'bowling_ball') {
      drawBowlingBall();
    } else if (state.mode === 'gravity_gun') {
      drawGravityGun();
    } else if (state.mode === 'sentry' || state.mode === 'emp') {
      drawSentryHeadAndFX();
    } else if (state.mode === 'heli' || (state.mode === 'wind_zone' && state.windZone.kind === 'heli')) {
      drawHeli();
    } else if (state.mode === 'bee') {
      drawBee();
    }

    // 5. Foreground effects (hit flashes, particles, EMP expanding circle, WA explosion)
    drawHitFlashes();
    drawParticles();
    drawEmpFlash();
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
          if (canvas && canvas.getBoundingClientRect) {
            var rect = canvas.getBoundingClientRect();
            if (rect.top < 0 || rect.bottom > (window.innerHeight || 800)) {
              canvas.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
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
    bakeAllTints();
    terrainBaseCanvas = bakeTerrain('flat');
    terrainPortalCanvas = bakeTerrain('portal');
    terrainHillCanvas = bakeTerrain('hill');
    setActivePit(false);
    terrainPitCanvas = bakeTerrain('pit');
    setActivePit(true);
    terrainPitWideCanvas = bakeTerrain('pit');
    setActivePit(false);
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
