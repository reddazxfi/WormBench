/* WormBench Lander Scene - Authentic WA Jungle terrain, animated clouds,
 * wind-driven falling leaves, and randomized Jungle object placement.
 * Written in ES5 for broad Windows 7 browser compatibility and low CPU usage.
 */
(function () {
  'use strict';

  var PAD_TOP = 120;
  var PAD_BOTTOM = 160;
  var PAD_LEFT = 190;
  var PAD_RIGHT = 190;

  var ASSET_BASE = 'assets/jungle/';
  var YOUTUBE_ID = 'fKUrheaRgA8';

  var CLOUD_META = {
    cloudl: { fw: 143, fh: 72, frames: 20, cols: 5, baseSpeed: 135 },
    cloudm: { fw: 121, fh: 47, frames: 20, cols: 5, baseSpeed: 80 },
    clouds: { fw: 51, fh: 31, frames: 20, cols: 5, baseSpeed: 42 }
  };

  var images = {};
  var loadedCount = 0;
  var totalToLoad = 0;
  var terrainReady = false;

  // Random wind on every page open: magnitude 25%..100%, random left (-1) or right (+1)
  var windDir = Math.random() < 0.5 ? -1 : 1;
  var windMag = 0.25 + Math.random() * 0.75;
  var wind = windDir * windMag;

  var ASSET_LIST = [
    { key: 'text', src: 'text.png' },
    { key: 'soil', src: 'soil.png' },
    { key: 'grass', src: 'grass.png' },
    { key: 'debris', src: 'debris.png' },
    { key: 'cloudl', src: 'cloudl.png' },
    { key: 'cloudm', src: 'cloudm.png' },
    { key: 'clouds', src: 'clouds.png' },
    { key: 'floor2', src: 'objects/floor2.png' },
    { key: 'floor3', src: 'objects/floor3.png' },
    { key: 'floor4', src: 'objects/floor4.png' },
    { key: 'floor7', src: 'objects/floor7.png' },
    { key: 'floor8', src: 'objects/floor8.png' },
    { key: 'floor9', src: 'objects/floor9.png' },
    { key: 'floor10', src: 'objects/floor10.png' },
    { key: 'left1', src: 'objects/left1.png' },
    { key: 'right1', src: 'objects/right1.png' },
    { key: 'right2', src: 'objects/right2.png' },
    { key: 'roof2', src: 'objects/roof2.png' },
    { key: 'roof3', src: 'objects/roof3.png' },
    { key: 'roof6', src: 'objects/roof6.png' }
  ];

  function randRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function shuffle(arr) {
    var copy = arr.slice();
    var i, j, tmp;
    for (i = copy.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /* ---- UI wiring: YouTube facade, mobile nav, placeholder tabs ---- */
  function initUI() {
    var facade = document.getElementById('yt-facade');
    if (facade) {
      var thumb = document.getElementById('yt-thumb');
      if (thumb) {
        var hi = new Image();
        hi.onload = function () {
          if (hi.naturalWidth > 200) {
            thumb.src = hi.src;
          }
        };
        hi.src = 'https://i.ytimg.com/vi/' + YOUTUBE_ID + '/maxresdefault.jpg';
      }

      var openVideo = function () {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/' + YOUTUBE_ID + '?autoplay=1&rel=0';
        iframe.title = 'WormBench Featured Video';
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('allowfullscreen', '');
        var parent = facade.parentNode;
        if (parent) {
          parent.replaceChild(iframe, facade);
        }
      };

      facade.addEventListener('click', openVideo);
      facade.addEventListener('keydown', function (e) {
        var code = e.keyCode || e.which;
        if (code === 13 || code === 32) {
          e.preventDefault();
          openVideo();
        }
      });
    }

    var toggle = document.getElementById('nav-toggle');
    var navList = document.getElementById('nav-list');
    if (toggle && navList) {
      toggle.addEventListener('click', function () {
        var isOpen = navList.className.indexOf('open') !== -1;
        if (isOpen) {
          navList.className = 'nav-list';
          toggle.setAttribute('aria-expanded', 'false');
        } else {
          navList.className = 'nav-list open';
          toggle.setAttribute('aria-expanded', 'true');
        }
      });
    }

    var toast = document.getElementById('soon-toast');
    var toastTimer = null;
    var soonLinks = document.querySelectorAll('.nav-soon');
    for (var i = 0; i < soonLinks.length; i++) {
      (function (el) {
        el.addEventListener('click', function (e) {
          e.preventDefault();
          if (el.blur) el.blur();
          if (!toast) return;
          toast.textContent = el.getAttribute('data-soon') || 'Coming soon!';
          toast.className = 'show';
          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(function () {
            toast.className = '';
          }, 2600);
        });
      })(soonLinks[i]);
    }

    // Delegated screenshot toggle buttons (e.g. Dark Mode / Light Mode preview)
    document.addEventListener('click', function (e) {
      var target = e.target || e.srcElement;
      while (target && target !== document) {
        if (target.getAttribute && target.getAttribute('data-swap-target')) {
          var targetId = target.getAttribute('data-swap-target');
          var newSrc = target.getAttribute('data-swap-src');
          var newAlt = target.getAttribute('data-swap-alt') || '';
          var el = document.getElementById(targetId);
          if (el && newSrc) {
            if (el.tagName && el.tagName.toLowerCase() === 'img') {
              el.src = newSrc;
              if (newAlt) el.alt = newAlt;
            } else if (el.getAttribute && el.getAttribute('data-auto-shot') !== null) {
              el.setAttribute('data-auto-shot', newSrc);
              if (newAlt) el.setAttribute('data-shot-alt', newAlt);
              var fileTag = el.querySelector('.shot-placeholder-file');
              if (fileTag) {
                fileTag.textContent = 'site/' + newSrc;
              }
              tryLoadShotInto(el, newSrc, newAlt);
            }
          }
          var group = target.parentNode ? target.parentNode.querySelectorAll('[data-swap-target]') : [];
          for (var k = 0; k < group.length; k++) {
            group[k].className = group[k].className.replace(/\s*active\b/g, '');
          }
          target.className += ' active';
          return;
        }
        target = target.parentNode;
      }
    });

    initCarousels();
  }

  /* ---- Contained slide carousel (weapon-editor.html, ES5 Win7 safe) ---- */
  function initCarousels() {
    var carousels = document.querySelectorAll('[data-we-carousel]');
    for (var i = 0; i < carousels.length; i++) {
      (function (root) {
        var slides = root.querySelectorAll('[data-slide-index]');
        var captions = root.querySelectorAll('[data-caption-index]');
        var tabs = root.querySelectorAll('[data-slide-goto]');
        var prevBtn = root.querySelector('[data-slide-prev]');
        var nextBtn = root.querySelector('[data-slide-next]');
        var counter = root.querySelector('[data-slide-counter]');
        var onlyNodes = root.querySelectorAll('[data-slide-only]');
        var total = slides.length;
        if (!total) return;

        var current = 0;

        function setSlide(idx) {
          current = ((idx % total) + total) % total;
          var k;
          for (k = 0; k < slides.length; k++) {
            var active = k === current;
            if (active) {
              slides[k].removeAttribute('hidden');
              if (slides[k].className.indexOf('active') === -1) slides[k].className += ' active';
            } else {
              slides[k].setAttribute('hidden', '');
              slides[k].className = slides[k].className.replace(/\s*active\b/g, '');
            }
          }
          for (k = 0; k < captions.length; k++) {
            var capActive = k === current;
            if (capActive) {
              captions[k].removeAttribute('hidden');
              if (captions[k].className.indexOf('active') === -1) captions[k].className += ' active';
            } else {
              captions[k].setAttribute('hidden', '');
              captions[k].className = captions[k].className.replace(/\s*active\b/g, '');
            }
          }
          for (k = 0; k < tabs.length; k++) {
            var tabIdx = parseInt(tabs[k].getAttribute('data-slide-goto'), 10);
            var tabActive = tabIdx === current;
            tabs[k].setAttribute('aria-selected', tabActive ? 'true' : 'false');
            if (tabActive) {
              if (tabs[k].className.indexOf('active') === -1) tabs[k].className += ' active';
            } else {
              tabs[k].className = tabs[k].className.replace(/\s*active\b/g, '');
            }
          }
          for (k = 0; k < onlyNodes.length; k++) {
            var targetSlide = parseInt(onlyNodes[k].getAttribute('data-slide-only'), 10);
            if (targetSlide === current) {
              onlyNodes[k].removeAttribute('hidden');
            } else {
              onlyNodes[k].setAttribute('hidden', '');
            }
          }
          if (counter) {
            counter.textContent = (current + 1) + ' / ' + total;
          }
          if (terrainReady) {
            renderShotTerrains();
          }
          updateWormScrollbar();
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            setSlide(current - 1);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            setSlide(current + 1);
          });
        }
        for (var t = 0; t < tabs.length; t++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var idx = parseInt(btn.getAttribute('data-slide-goto'), 10);
              if (!isNaN(idx)) setSlide(idx);
            });
          })(tabs[t]);
        }

        document.addEventListener('keydown', function (e) {
          var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
          if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
          var code = e.keyCode || e.which;
          if (code === 37) {
            setSlide(current - 1);
          } else if (code === 39) {
            setSlide(current + 1);
          }
        });

        setSlide(0);
      })(carousels[i]);
    }
  }

  /* ---- Progressive auto-loader for reserved tutorial screenshot slots ---- */
  function tryLoadShotInto(container, src, altText) {
    if (!container || !src) return;
    var reqToken = String((parseInt(container.getAttribute('data-shot-req') || '0', 10) || 0) + 1);
    container.setAttribute('data-shot-req', reqToken);

    var probe = new Image();
    probe.onload = function () {
      if (container.getAttribute('data-shot-req') !== reqToken) return;
      var img = container.querySelector('.shot-auto-img');
      if (!img) {
        img = document.createElement('img');
        img.className = 'shot-auto-img';
        container.appendChild(img);
      }
      img.src = src;
      img.alt = altText || container.getAttribute('data-shot-alt') || '';
      if (container.className.indexOf('has-auto-img') === -1) {
        container.className += ' has-auto-img';
      }
      if (terrainReady) {
        renderShotTerrains();
      }
      updateWormScrollbar();
    };
    probe.onerror = function () {
      if (container.getAttribute('data-shot-req') !== reqToken) return;
      var existingImg = container.querySelector('.shot-auto-img');
      if (existingImg && existingImg.parentNode) {
        existingImg.parentNode.removeChild(existingImg);
      }
      container.className = container.className.replace(/\s*has-auto-img\b/g, '');
      if (terrainReady) {
        renderShotTerrains();
      }
      updateWormScrollbar();
    };
    probe.src = src;
  }

  function upgradeAutoShots() {
    var nodes = document.querySelectorAll('[data-auto-shot]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var src = el.getAttribute('data-auto-shot');
      var altText = el.getAttribute('data-shot-alt') || '';
      if (src) {
        tryLoadShotInto(el, src, altText);
      }
    }
  }

  /* ---- WA Grass Fringe analysis ---- */
  function analyzeGrass(grassImg) {
    var gw = grassImg.width;
    var gh = grassImg.height;
    var c = document.createElement('canvas');
    c.width = gw;
    c.height = gh;
    var ctx = c.getContext('2d');
    ctx.drawImage(grassImg, 0, 0);
    var data = ctx.getImageData(0, 0, gw, gh).data;

    function isOpaque(x, y) {
      if (x < 0 || y < 0 || x >= gw || y >= gh) return false;
      return data[(y * gw + x) * 4 + 3] > 16;
    }

    var rawTop = [];
    var minTop = gh;
    var maxBot = -1;
    var x, top, bot;
    for (x = 0; x < 128; x++) {
      top = 0;
      while (top < gh && !isOpaque(x, top)) top++;
      bot = gh - 1;
      while (bot >= 0 && !isOpaque(x, bot)) bot--;
      rawTop.push([top, bot]);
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
    var bottomFirst = [];
    var bottomLast = [];
    var shift = gh - maxBot - 1;
    for (var i = 0; i < 64; i++) {
      topFirst.push(rawTop[i][0] - minTop);
      topLast.push(rawTop[i][1] - minTop);
      bottomFirst.push(rawTop[i + 64][0] + shift);
      bottomLast.push(rawTop[i + 64][1] + shift);
    }

    return {
      width: gw,
      height: gh,
      data: data,
      minTop: minTop,
      maxBot: maxBot,
      topFirst: topFirst,
      topLast: topLast,
      bottomFirst: bottomFirst,
      bottomLast: bottomLast
    };
  }

  var cachedGrass = null;
  var cachedTexData = null;

  function getTexData(img) {
    if (cachedTexData) return cachedTexData;
    var c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    var ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    cachedTexData = {
      width: img.width,
      height: img.height,
      data: ctx.getImageData(0, 0, img.width, img.height).data
    };
    return cachedTexData;
  }

  function drawProp(ctx, img, x, y, mirrored) {
    if (!img) return;
    if (!mirrored) {
      ctx.drawImage(img, Math.round(x), Math.round(y));
      return;
    }
    ctx.save();
    ctx.translate(Math.round(x) + img.width, Math.round(y));
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  /* ---- Randomized Jungle object layout (generated once per page load) ---- */
  var propLayout = null;

  function buildRandomPropLayout() {
    // Floor objects (all <= 114px tall so they never collide with the nav bar)
    var floorPool = shuffle([
      { key: 'floor2', sink: 16 },  // hippo
      { key: 'floor3', sink: 15 },  // flower
      { key: 'floor4', sink: 14 },  // flower
      { key: 'floor7', sink: 12 },  // frog
      { key: 'floor8', sink: 22 },  // palm tree
      { key: 'floor9', sink: 14 },  // sitting monkey
      { key: 'floor10', sink: 20 }  // eyes bush
    ]);

    // Pick 4-5 floor objects spaced across normalized slots [0.06 .. 0.90]
    var floorCount = 4 + Math.floor(Math.random() * 2);
    var floorSlots = [];
    var i;
    for (i = 0; i < floorCount && i < floorPool.length; i++) {
      var segStart = 0.05 + (i / floorCount) * 0.86;
      var segEnd = 0.05 + ((i + 1) / floorCount) * 0.86;
      var t = randRange(segStart + 0.02, Math.max(segStart + 0.03, segEnd - 0.06));
      floorSlots.push({
        key: floorPool[i].key,
        sink: floorPool[i].sink,
        t: t,
        mirrored: Math.random() < 0.5
      });
    }

    // Wall objects:
    // left1 has its tail on the left edge (anchors into right wall un-mirrored, left wall mirrored)
    // right2 has its tail on the right edge (anchors into left wall un-mirrored, right wall mirrored)
    // right1 is jungle leaves (anchors from right/left cleanly either way)
    function pickWallProp(isLeftWall) {
      var r = Math.random();
      if (r < 0.42) {
        return { key: 'left1', mirrored: isLeftWall, inset: 25 };
      }
      if (r < 0.78) {
        return { key: 'right2', mirrored: !isLeftWall, inset: 28 };
      }
      return { key: 'right1', mirrored: isLeftWall, inset: 28 };
    }

    var leftWall = [];
    var leftCount = Math.random() < 0.7 ? 2 : 1;
    if (leftCount === 1) {
      var lw = pickWallProp(true);
      lw.t = randRange(0.22, 0.56);
      leftWall.push(lw);
    } else {
      var lw1 = pickWallProp(true);
      lw1.t = randRange(0.08, 0.24);
      var lw2 = pickWallProp(true);
      lw2.t = randRange(0.50, 0.66);
      leftWall.push(lw1, lw2);
    }

    var rightWall = [];
    var rightCount = Math.random() < 0.7 ? 2 : 1;
    if (rightCount === 1) {
      var rw = pickWallProp(false);
      rw.t = randRange(0.22, 0.56);
      rightWall.push(rw);
    } else {
      var rw1 = pickWallProp(false);
      rw1.t = randRange(0.08, 0.24);
      var rw2 = pickWallProp(false);
      rw2.t = randRange(0.48, 0.64);
      rightWall.push(rw1, rw2);
    }

    // Roof / ceiling objects (all <= 120px tall so they never overlap the slogan/stats)
    var roofChoices = [
      { key: 'roof6', sink: 24 }, // hanging branch
      { key: 'roof3', sink: 18 }, // fruit cluster
      { key: 'roof2', sink: 12 }, // pear fruit
      { key: 'roof6', sink: 24 },
      { key: 'roof2', sink: 12 }
    ];
    var roofPool = shuffle(roofChoices);
    var roofCount = 4;
    var roofSlots = [];
    for (i = 0; i < roofCount; i++) {
      var rStart = 0.08 + (i / roofCount) * 0.80;
      var rEnd = 0.08 + ((i + 1) / roofCount) * 0.80;
      roofSlots.push({
        key: roofPool[i].key,
        sink: roofPool[i].sink,
        t: randRange(rStart + 0.02, Math.max(rStart + 0.03, rEnd - 0.05)),
        mirrored: Math.random() < 0.5
      });
    }

    return {
      floor: floorSlots,
      leftWall: leftWall,
      rightWall: rightWall,
      roof: roofSlots
    };
  }

  /* ---- Reusable WA organic terrain rock + grass-fringe builder ----
   * Optional cutoutOpts ({ left, top, right, bottom, radius }) carves a
   * hollow cavern inside the rock so ApplyGrassFringe paints authentic
   * inner ceiling/roof and floor grass layers along the inside edges.
   */
  function buildTerrainCanvas(stageW, stageH, seedOffset, cutoutOpts) {
    var padMask = 10;
    var mw = stageW + padMask * 2;
    var mh = stageH + padMask * 2;
    var mask = new Uint8Array(mw * mh);
    var radius = Math.min(24, Math.floor(Math.min(stageW, stageH) * 0.07));
    var s0 = seedOffset || 0;

    var x, y;
    for (y = 0; y < mh; y++) {
      var ny = y - padMask;
      var leftEdge = Math.round(Math.sin(ny * 0.045 + s0) * 3.0 + Math.sin(ny * 0.11 + 1.2 + s0) * 1.6);
      var rightEdge = stageW + Math.round(Math.sin(ny * 0.041 + 2.4 + s0) * 3.0 + Math.sin(ny * 0.13 + s0) * 1.6);
      for (x = 0; x < mw; x++) {
        var nx = x - padMask;
        var topEdge = Math.round(Math.sin(nx * 0.032 + 0.5 + s0) * 2.8 + Math.sin(nx * 0.09 + s0) * 1.4);
        var botEdge = stageH + Math.round(Math.sin(nx * 0.036 + 1.9 + s0) * 3.0 + Math.sin(nx * 0.085 + s0) * 1.6);

        if (nx < leftEdge || nx >= rightEdge || ny < topEdge || ny >= botEdge) {
          continue;
        }

        var dx = 0;
        var dy = 0;
        if (nx < leftEdge + radius) dx = (leftEdge + radius) - nx;
        else if (nx > rightEdge - 1 - radius) dx = nx - (rightEdge - 1 - radius);
        if (ny < topEdge + radius) dy = (topEdge + radius) - ny;
        else if (ny > botEdge - 1 - radius) dy = ny - (botEdge - 1 - radius);

        if (dx > 0 && dy > 0 && dx * dx + dy * dy > radius * radius) {
          continue;
        }

        if (cutoutOpts) {
          var cLeft = cutoutOpts.left + Math.round(Math.sin(ny * 0.055 + 0.7 + s0) * 1.8);
          var cRight = cutoutOpts.right + Math.round(Math.sin(ny * 0.05 + 2.1 + s0) * 1.8);
          var cTop = cutoutOpts.top + Math.round(Math.sin(nx * 0.042 + 1.3 + s0) * 1.8);
          var cBot = cutoutOpts.bottom + Math.round(Math.sin(nx * 0.048 + 0.4 + s0) * 1.8);
          if (nx >= cLeft && nx < cRight && ny >= cTop && ny < cBot) {
            var cr = cutoutOpts.radius || 10;
            var cdx = 0;
            var cdy = 0;
            if (nx < cLeft + cr) cdx = (cLeft + cr) - nx;
            else if (nx > cRight - 1 - cr) cdx = nx - (cRight - 1 - cr);
            if (ny < cTop + cr) cdy = (cTop + cr) - ny;
            else if (ny > cBot - 1 - cr) cdy = ny - (cBot - 1 - cr);
            if (!(cdx > 0 && cdy > 0 && cdx * cdx + cdy * cdy > cr * cr)) {
              continue;
            }
          }
        }

        mask[y * mw + x] = 1;
      }
    }

    var tCanvas = document.createElement('canvas');
    tCanvas.width = mw;
    tCanvas.height = mh;
    var tCtx = tCanvas.getContext('2d');
    var outImg = tCtx.createImageData(mw, mh);
    var out = outImg.data;

    var tex = getTexData(images.text);
    var tw = tex.width;
    var th = tex.height;
    var td = tex.data;

    for (y = 0; y < mh; y++) {
      var row = y * mw;
      var ty = (y % th) * tw;
      for (x = 0; x < mw; x++) {
        if (mask[row + x] === 0) continue;
        var s = (ty + (x % tw)) * 4;
        var d = (row + x) * 4;
        out[d] = td[s];
        out[d + 1] = td[s + 1];
        out[d + 2] = td[s + 2];
        out[d + 3] = td[s + 3];
      }
    }

    if (!cachedGrass) {
      cachedGrass = analyzeGrass(images.grass);
    }
    var g = cachedGrass;
    var gh = g.height;
    var gw = g.width;
    var gd = g.data;

    for (x = 0; x < mw; x++) {
      var yy = mh - 1;
      while (yy > 0) {
        if (mask[yy * mw + x] === 0) {
          while (yy > 0) {
            yy--;
            if (mask[yy * mw + x] !== 0) break;
          }
        }
        var bottom = yy;
        var topDone = false;
        if (mask[yy * mw + x] !== 0) {
          for (;;) {
            if (yy <= 0) {
              topDone = true;
              break;
            }
            yy--;
            if (mask[yy * mw + x] === 0) break;
          }
        }
        var col = x & 0x3f;
        var half, k, dy2, srcIdx, dstIdx;
        if (!topDone && yy > 0 && gh > 0) {
          half = Math.floor((bottom - yy + 1) / 2);
          for (k = 0; k < half && k < gh; k++) {
            dy2 = yy + 1 + k;
            if (dy2 < 0 || dy2 >= mh) continue;
            dstIdx = (dy2 * mw + x) * 4;
            if (k < g.topFirst[col]) {
              out[dstIdx + 3] = 0;
            } else if (k < g.topLast[col]) {
              srcIdx = ((g.minTop + k) * gw + col) * 4;
              out[dstIdx] = gd[srcIdx];
              out[dstIdx + 1] = gd[srcIdx + 1];
              out[dstIdx + 2] = gd[srcIdx + 2];
              out[dstIdx + 3] = gd[srcIdx + 3];
            }
          }
        }
        if (bottom < mh - 1 && gh > 0) {
          half = Math.floor((bottom - yy) / 2);
          var ig = 0;
          var j = gh - 1;
          var e = bottom;
          for (; ig < half && ig < gh; ig++, j--, e--) {
            if (e < 0 || e >= mh) continue;
            dstIdx = (e * mw + x) * 4;
            if (j > g.bottomLast[col]) {
              out[dstIdx + 3] = 0;
            } else if (j > g.bottomFirst[col]) {
              srcIdx = ((g.maxBot - ig) * gw + (col + 64)) * 4;
              out[dstIdx] = gd[srcIdx];
              out[dstIdx + 1] = gd[srcIdx + 1];
              out[dstIdx + 2] = gd[srcIdx + 2];
              out[dstIdx + 3] = gd[srcIdx + 3];
            }
          }
        }
      }
    }

    tCtx.putImageData(outImg, 0, 0);
    return { canvas: tCanvas, padMask: padMask };
  }

  /* ---- Render carved WA Jungle caverns around Getting Started steps (.gs-island) ---- */
  function renderIslandTerrains() {
    if (!images.text || !images.grass || !images.soil) return;
    var islands = document.querySelectorAll('.gs-island');
    for (var i = 0; i < islands.length; i++) {
      var box = islands[i];
      var canvas = box.querySelector('.island-terrain-canvas');
      if (!canvas) continue;
      var w = box.offsetWidth;
      var h = box.offsetHeight;
      if (w <= 0 || h <= 0) continue;

      var padT = 82;
      var padB = 46;
      var padX = 16;
      var cw = w + padX * 2;
      var ch = h + padT + padB;
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
      canvas.style.left = -padX + 'px';
      canvas.style.top = -padT + 'px';

      var ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cw, ch);

      // Floor prop perched behind the outer top grass fringe (authentic WA in_front = 0)
      var propKey = box.getAttribute('data-prop');
      var propImg = propKey ? images[propKey] : null;
      if (propImg) {
        var propFrac = parseFloat(box.getAttribute('data-prop-x') || '0.75');
        var propMirror = box.getAttribute('data-prop-mirror') === '1';
        var px = padX + w * propFrac - propImg.width * 0.5;
        if (px < padX + 8) px = padX + 8;
        if (px + propImg.width > padX + w - 8) px = padX + w - 8 - propImg.width;
        var sink = propKey === 'floor9' ? 14 : (propKey === 'floor3' ? 16 : 12);
        var py = padT - propImg.height + sink;
        drawProp(ctx, propImg, px, py, propMirror);
      }

      // Optional small hanging fruit beneath the outer bottom edge
      var roofKey = box.getAttribute('data-roof');
      var roofImg = roofKey ? images[roofKey] : null;
      if (roofImg) {
        var roofFrac = parseFloat(box.getAttribute('data-roof-x') || '0.2');
        var roofMirror = box.getAttribute('data-roof-mirror') === '1';
        var rx = padX + w * roofFrac - roofImg.width * 0.5;
        var ry = padT + h - 14;
        drawProp(ctx, roofImg, rx, ry, roofMirror);
      }

      // Hollow cavern bounds (thick enough rock beams for BOTH outer and inner roof/grass fringes)
      var wallX = 16;
      var wallTop = 24;
      var wallBot = 24;
      var cutout = {
        left: wallX,
        top: wallTop,
        right: w - wallX,
        bottom: h - wallBot,
        radius: 10
      };

      // Draw WA destroyed soil.png behind the cutout (slightly extended under rock edge so trimmed grass reveals soil)
      var soilLeft = padX + wallX - 8;
      var soilTop = padT + wallTop - 8;
      var soilW = Math.max(0, w - (wallX - 8) * 2);
      var soilH = Math.max(0, h - (wallTop - 8) - (wallBot - 8));
      var soilPattern = ctx.createPattern(images.soil, 'repeat');
      if (soilPattern && soilW > 0 && soilH > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(soilLeft, soilTop, soilW, soilH);
        ctx.clip();
        ctx.fillStyle = soilPattern;
        ctx.fillRect(soilLeft, soilTop, soilW, soilH);
        ctx.fillStyle = 'rgba(5, 9, 7, 0.46)';
        ctx.fillRect(soilLeft, soilTop, soilW, soilH);
        ctx.restore();
      }

      // Draw hollowed rock ring with automatic grass/roof fringes on outer AND inner edges
      var built = buildTerrainCanvas(w, h, (i + 3) * 2.3, cutout);
      ctx.drawImage(built.canvas, padX - built.padMask, padT - built.padMask);
    }
  }

  /* ---- Render WA Jungle terrain around underground screenshot boxes (.terrain-shot) ---- */
  function renderShotTerrains() {
    if (!images.text || !images.grass) return;
    var shots = document.querySelectorAll('.terrain-shot');
    var smallProps = ['floor3', 'floor4', 'floor7'];
    for (var i = 0; i < shots.length; i++) {
      var box = shots[i];
      var canvas = box.querySelector('.shot-terrain-canvas');
      if (!canvas) continue;
      var w = box.offsetWidth;
      var h = box.offsetHeight;
      if (w <= 0 || h <= 0) continue;

      var padT = 48;
      var padB = 18;
      var padX = 14;
      var cw = w + padX * 2;
      var ch = h + padT + padB;
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
      canvas.style.left = -padX + 'px';
      canvas.style.top = -padT + 'px';

      var ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cw, ch);

      // Subtle small Jungle prop perched on top of the terrain frame
      var propKey = smallProps[i % smallProps.length];
      var propImg = images[propKey];
      if (propImg && w > 280) {
        var px = padX + (i % 2 === 0 ? w * 0.82 : w * 0.14) - propImg.width * 0.5;
        var py = padT - propImg.height + 14;
        drawProp(ctx, propImg, px, py, i % 2 === 1);
      }

      var built = buildTerrainCanvas(w, h, (i + 1) * 1.7);
      ctx.drawImage(built.canvas, padX - built.padMask, padT - built.padMask);
    }
  }

  /* ---- Bake static WA Jungle terrain frame + randomized objects ---- */
  function renderTerrainFrame() {
    renderIslandTerrains();
    renderShotTerrains();

    var stage = document.getElementById('video-stage');
    var canvas = document.getElementById('terrain-canvas');
    if (!stage || !canvas || !images.text || !images.grass) return;

    var stageW = stage.offsetWidth;
    var stageH = stage.offsetHeight;
    if (stageW <= 0 || stageH <= 0) return;

    if (!propLayout) {
      propLayout = buildRandomPropLayout();
    }

    var cw = stageW + PAD_LEFT + PAD_RIGHT;
    var ch = stageH + PAD_TOP + PAD_BOTTOM;
    canvas.width = cw;
    canvas.height = ch;
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    canvas.style.left = -PAD_LEFT + 'px';
    canvas.style.top = -PAD_TOP + 'px';

    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, cw, ch);

    var compact = stageW < 540;
    var boxLeft = PAD_LEFT;
    var boxTop = PAD_TOP;
    var boxRight = PAD_LEFT + stageW;
    var boxBottom = PAD_TOP + stageH;
    var i, item, img, px, py;

    // 1. Draw randomized Jungle objects behind the terrain edge (WA in_front = 0)
    var lastRight = -9999;
    for (i = 0; i < propLayout.floor.length; i++) {
      item = propLayout.floor[i];
      img = images[item.key];
      if (!img) continue;
      if (compact && i > 2) break;
      px = boxLeft + item.t * stageW - img.width * 0.5;
      if (px < boxLeft + 12) px = boxLeft + 12;
      if (px + img.width > boxRight - 12) px = boxRight - 12 - img.width;
      if (px < lastRight + 8) continue;
      py = boxTop - img.height + item.sink;
      drawProp(ctx, img, px, py, item.mirrored);
      lastRight = px + img.width;
    }

    if (!compact) {
      for (i = 0; i < propLayout.leftWall.length; i++) {
        item = propLayout.leftWall[i];
        img = images[item.key];
        if (!img) continue;
        px = boxLeft - img.width + item.inset;
        py = boxTop + item.t * stageH;
        drawProp(ctx, img, px, py, item.mirrored);
      }
      for (i = 0; i < propLayout.rightWall.length; i++) {
        item = propLayout.rightWall[i];
        img = images[item.key];
        if (!img) continue;
        px = boxRight - item.inset;
        py = boxTop + item.t * stageH;
        drawProp(ctx, img, px, py, item.mirrored);
      }
    }

    lastRight = -9999;
    for (i = 0; i < propLayout.roof.length; i++) {
      item = propLayout.roof[i];
      img = images[item.key];
      if (!img) continue;
      if (compact && i > 1) break;
      px = boxLeft + item.t * stageW - img.width * 0.5;
      if (px < boxLeft + 18) px = boxLeft + 18;
      if (px + img.width > boxRight - 18) px = boxRight - 18 - img.width;
      if (px < lastRight + 10) continue;
      py = boxBottom - item.sink;
      drawProp(ctx, img, px, py, item.mirrored);
      lastRight = px + img.width;
    }

    // 2. Render tiled WA rock texture + ApplyGrassFringe
    var built = buildTerrainCanvas(stageW, stageH, 0);
    ctx.drawImage(built.canvas, PAD_LEFT - built.padMask, PAD_TOP - built.padMask);
  }

  /* ---- Align sky gradient + Jungle volcano backdrop to terrain bottom or sky anchor ---- */
  function syncHorizon() {
    var anchor = document.getElementById('video-stage') || document.getElementById('sky-anchor');
    var skyLayer = document.getElementById('sky-layer');
    var skyCanvas = document.getElementById('sky-canvas');
    var pageWrap = document.getElementById('page-wrap');
    if (!anchor || !skyLayer || !skyCanvas || !pageWrap) return;

    var anchorRect = anchor.getBoundingClientRect();
    var wrapRect = pageWrap.getBoundingClientRect();
    var anchorBottom = Math.round(anchorRect.bottom - wrapRect.top);
    var extra = anchor.id === 'video-stage' ? 28 : 0;
    var horizonY = Math.max(300, anchorBottom + extra);

    skyLayer.style.height = horizonY + 'px';

    var canvasH = horizonY + 140;
    var canvasW = pageWrap.offsetWidth || window.innerWidth;
    skyCanvas.style.height = canvasH + 'px';
    if (skyCanvas.width !== canvasW || skyCanvas.height !== canvasH) {
      skyCanvas.width = canvasW;
      skyCanvas.height = canvasH;
    }
  }

  /* ---- Animated WA clouds & wind-driven falling leaves (30fps cap) ---- */
  var clouds = [];
  var leaves = [];
  var animRunning = false;
  var lastDraw = 0;
  var simTick = 0;

  function initParticles() {
    var skyCanvas = document.getElementById('sky-canvas');
    var w = skyCanvas ? skyCanvas.width : 1280;
    var h = skyCanvas ? skyCanvas.height : 780;

    // 6 clouds across 3 parallax depths (small back -> medium mid -> large front)
    // Each cloud moves with the page's randomized wind + its own randomized speed multiplier
    var specs = [
      { key: 'clouds', yMin: 56, yMax: 108 },
      { key: 'clouds', yMin: 24, yMax: 92 },
      { key: 'cloudm', yMin: 18, yMax: 74 },
      { key: 'cloudm', yMin: 40, yMax: 96 },
      { key: 'cloudl', yMin: 10, yMax: 52 },
      { key: 'cloudl', yMin: 14, yMax: 66 }
    ];

    clouds = [];
    var i, sp, meta;
    for (i = 0; i < specs.length; i++) {
      sp = specs[i];
      meta = CLOUD_META[sp.key];
      clouds.push({
        key: sp.key,
        meta: meta,
        x: ((i + randRange(0.1, 0.85)) / specs.length) * (w + meta.fw) - meta.fw * 0.5,
        y: Math.round(randRange(sp.yMin, sp.yMax)),
        vx: meta.baseSpeed * wind * randRange(0.72, 1.35),
        animPhase: Math.random() * 38,
        animFps: randRange(9, 14)
      });
    }

    // Falling Jungle leaves: vertical fall + horizontal drift driven by wind
    leaves = [];
    var leafCount = w < 640 ? 14 : 26;
    for (i = 0; i < leafCount; i++) {
      leaves.push({
        x: Math.random() * (w + 120) - 60,
        y: Math.random() * (h + 80) - 60,
        vy: randRange(26, 62),
        vx: wind * randRange(50, 105),
        swayAmp: randRange(6, 16),
        swayFreq: randRange(0.8, 1.7),
        phase: Math.random() * 1000,
        fps: randRange(25.6, 57.6)
      });
    }
  }

  function pingPongFrame(frameCount, raw) {
    var period = frameCount * 2 - 2;
    var pos = ((raw % period) + period) % period;
    return pos < frameCount ? pos : period - pos;
  }

  function drawParticlesFrame(dtSec) {
    var skyCanvas = document.getElementById('sky-canvas');
    if (!skyCanvas) return;
    var ctx = skyCanvas.getContext('2d');
    if (!ctx) return;

    var w = skyCanvas.width;
    var h = skyCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;

    simTick += dtSec * 50; // WA 50 Hz ambient clock

    // 1. Animated drifting WA clouds (ping-pong 20 frames, wind + parallax + random speed)
    var i, c, img, m, fIdx, sx, sy;
    for (i = 0; i < clouds.length; i++) {
      c = clouds[i];
      img = images[c.key];
      if (!img) continue;
      m = c.meta;

      c.x += c.vx * dtSec;
      if (c.vx > 0 && c.x > w + 40) {
        c.x = -m.fw - 40;
      } else if (c.vx < 0 && c.x < -m.fw - 40) {
        c.x = w + 40;
      }

      fIdx = pingPongFrame(m.frames, Math.floor((simTick / 50) * c.animFps + c.animPhase));
      sx = (fIdx % m.cols) * m.fw;
      sy = Math.floor(fIdx / m.cols) * m.fh;
      ctx.drawImage(img, sx, sy, m.fw, m.fh, Math.round(c.x), c.y, m.fw, m.fh);
    }

    // 2. Wind-driven falling WA Jungle leaves (debris.png: 16x8 grid of 60x60 frames)
    var debris = images.debris;
    if (!debris) return;

    var fadeStart = h - 120;
    var lf, drawX, alpha;
    for (i = 0; i < leaves.length; i++) {
      lf = leaves[i];
      lf.x += lf.vx * dtSec;
      lf.y += lf.vy * dtSec;

      if (lf.y > h + 20) {
        lf.y = -60;
        lf.x = Math.random() * (w + 120) - 60;
      }
      if (lf.vx > 0 && lf.x > w + 60) {
        lf.x = -60;
      } else if (lf.vx < 0 && lf.x < -60) {
        lf.x = w + 60;
      }

      drawX = lf.x + Math.sin((simTick / 50) * lf.swayFreq + lf.phase) * lf.swayAmp;
      fIdx = Math.floor(((simTick + lf.phase) * lf.fps) / 50) % 128;
      if (fIdx < 0) fIdx += 128;
      sx = (fIdx % 16) * 60;
      sy = Math.floor(fIdx / 16) * 60;

      if (lf.y > fadeStart) {
        alpha = 1 - (lf.y - fadeStart) / 120;
        if (alpha <= 0.02) continue;
        ctx.globalAlpha = alpha;
      } else {
        ctx.globalAlpha = 1;
      }

      ctx.drawImage(debris, sx, sy, 60, 60, Math.round(drawX), Math.round(lf.y), 60, 60);
    }
    ctx.globalAlpha = 1;
  }

  function startLoop() {
    if (animRunning) return;
    animRunning = true;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      drawParticlesFrame(0);
      return;
    }

    var raf = window.requestAnimationFrame || function (cb) { return setTimeout(function () { cb(Date.now()); }, 33); };
    function step(now) {
      if (!animRunning) return;
      raf(step);
      if (document.hidden) {
        lastDraw = now;
        return;
      }
      if (now - lastDraw < 32) return; // Cap at ~30fps for low CPU on Windows 7
      var dt = lastDraw ? Math.min(0.1, (now - lastDraw) / 1000) : 0.033;
      lastDraw = now;
      drawParticlesFrame(dt);
    }
    raf(step);
  }

  /* ---- Custom WA Worm Scrollbar (ES5, crisp pixel snapping, Win7 safe) ---- */
  var updateWormScrollbar = function () {};

  function initWormScrollbar() {
    var track = document.getElementById('worm-scrollbar');
    var thumb = document.getElementById('worm-thumb');
    if (!track || !thumb) return;

    var TRACK_PAD = 4;
    var MIN_THUMB = 54;
    var dragging = false;
    var dragStartY = 0;
    var dragStartScroll = 0;

    function getMetrics() {
      var docEl = document.documentElement;
      var body = document.body;
      var viewH = window.innerHeight || docEl.clientHeight;
      var docH = Math.max(
        body ? body.scrollHeight : 0,
        docEl ? docEl.scrollHeight : 0
      );
      var maxScroll = Math.max(0, docH - viewH);
      var scrollTop = window.pageYOffset !== undefined ? window.pageYOffset : (docEl.scrollTop || body.scrollTop || 0);
      var trackH = Math.max(0, viewH - TRACK_PAD * 2);
      var thumbH = docH > 0 ? Math.max(MIN_THUMB, Math.round((viewH / docH) * trackH)) : MIN_THUMB;
      if (thumbH > trackH) thumbH = trackH;
      var maxThumbY = Math.max(0, trackH - thumbH);
      return {
        viewH: viewH,
        docH: docH,
        maxScroll: maxScroll,
        scrollTop: scrollTop,
        trackH: trackH,
        thumbH: thumbH,
        maxThumbY: maxThumbY
      };
    }

    updateWormScrollbar = function () {
      var m = getMetrics();
      if (m.maxScroll <= 2) {
        track.className = 'hidden';
        return;
      }
      track.className = '';
      var ratio = m.maxScroll > 0 ? m.scrollTop / m.maxScroll : 0;
      if (ratio < 0) ratio = 0;
      if (ratio > 1) ratio = 1;
      var topPx = TRACK_PAD + Math.round(ratio * m.maxThumbY);
      thumb.style.height = m.thumbH + 'px';
      thumb.style.top = topPx + 'px';
    };

    thumb.addEventListener('mousedown', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var m = getMetrics();
      dragging = true;
      dragStartY = e.clientY;
      dragStartScroll = m.scrollTop;
      thumb.className = 'dragging';
      // Temporarily disable smooth scrolling so dragging tracks 1:1
      document.documentElement.style.scrollBehavior = 'auto';
    });

    window.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      var m = getMetrics();
      if (m.maxThumbY <= 0) return;
      var dy = e.clientY - dragStartY;
      var targetScroll = dragStartScroll + (dy / m.maxThumbY) * m.maxScroll;
      if (targetScroll < 0) targetScroll = 0;
      if (targetScroll > m.maxScroll) targetScroll = m.maxScroll;
      window.scrollTo(0, Math.round(targetScroll));
    });

    window.addEventListener('mouseup', function () {
      if (!dragging) return;
      dragging = false;
      thumb.className = '';
      document.documentElement.style.scrollBehavior = '';
    });

    track.addEventListener('mousedown', function (e) {
      if (e.target === thumb) return;
      var m = getMetrics();
      if (m.maxThumbY <= 0) return;
      var clickY = e.clientY - TRACK_PAD - m.thumbH * 0.5;
      var ratio = clickY / m.maxThumbY;
      if (ratio < 0) ratio = 0;
      if (ratio > 1) ratio = 1;
      window.scrollTo(0, Math.round(ratio * m.maxScroll));
    });

    window.addEventListener('scroll', updateWormScrollbar);
    updateWormScrollbar();
  }

  function onAllAssetsLoaded() {
    terrainReady = true;
    syncHorizon();
    renderTerrainFrame();
    initParticles();
    startLoop();
    updateWormScrollbar();
  }

  function loadAssets() {
    totalToLoad = ASSET_LIST.length;
    for (var i = 0; i < ASSET_LIST.length; i++) {
      (function (item) {
        var img = new Image();
        img.onload = function () {
          images[item.key] = img;
          loadedCount++;
          if (loadedCount === totalToLoad) {
            onAllAssetsLoaded();
          }
        };
        img.onerror = function () {
          loadedCount++;
          if (loadedCount === totalToLoad) {
            onAllAssetsLoaded();
          }
        };
        img.src = ASSET_BASE + item.src;
      })(ASSET_LIST[i]);
    }
  }

  var resizeTimer = null;
  function onResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      syncHorizon();
      if (terrainReady) {
        renderTerrainFrame();
      }
      updateWormScrollbar();
    }, 120);
  }

  function boot() {
    initUI();
    upgradeAutoShots();
    initWormScrollbar();
    syncHorizon();
    loadAssets();
    window.__wbOnLangChange = function () {
      syncHorizon();
      if (terrainReady) {
        renderTerrainFrame();
      }
      updateWormScrollbar();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('load', function () {
      syncHorizon();
      if (terrainReady) {
        renderIslandTerrains();
        renderShotTerrains();
      }
      updateWormScrollbar();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
