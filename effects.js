/* Shared effects: adaptive falling snow + popup open/close/swap transitions (no button animations). */
(function () {
    var css =
        '.race-card,.private-card{content-visibility:auto;contain-intrinsic-size:auto 300px}' +
        '.xmas-snow-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;opacity:.85}' +
        '.bw-hidden-anim *{animation-play-state:paused!important}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    document.addEventListener('visibilitychange', function () {
        document.documentElement.classList.toggle('bw-hidden-anim', document.hidden);
    });

    function snow() {
        if (document.getElementById('xmas-snow-canvas')) return;
        var c = document.createElement('canvas');
        c.id = 'xmas-snow-canvas';
        c.className = 'xmas-snow-canvas';
        c.setAttribute('aria-hidden', 'true');
        document.body.appendChild(c);
        var ctx = c.getContext('2d');
        if (!ctx) return;
        var w = 0, h = 0, flakes = [];
        var cores = navigator.hardwareConcurrency || 4;
        var maxFlakes = cores <= 2 ? 40 : cores <= 4 ? 70 : 110;
        var target = maxFlakes;

        function resize() {
            var d = Math.min(window.devicePixelRatio || 1, cores <= 4 ? 1 : 1.5);
            w = window.innerWidth; h = window.innerHeight;
            c.width = Math.round(w * d); c.height = Math.round(h * d);
            ctx.setTransform(d, 0, 0, d, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize, { passive: true });

        for (var i = 0; i < maxFlakes; i++) {
            flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.2,
                vy: 0.5 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.3, p: Math.random() * 6.28 });
        }

        var styles = ['rgba(244,248,255,.38)', 'rgba(244,248,255,.58)', 'rgba(244,248,255,.8)'];
        var t = 0, last = 0, cost = 0, slow = 0;

        function tick(now) {
            requestAnimationFrame(tick);
            var gap = now - last;
            if (document.hidden || gap < 30) return;
            last = now;
            var s = performance.now();
            t += 0.02;
            ctx.clearRect(0, 0, w, h);
            var n = Math.min(target, flakes.length);
            for (var b = 0; b < 3; b++) {
                ctx.beginPath();
                ctx.fillStyle = styles[b];
                for (var j = b; j < n; j += 3) {
                    var f = flakes[j];
                    f.y += f.vy * Math.min(gap / 33, 3);
                    f.x += f.vx + Math.sin(t + f.p) * 0.18;
                    if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
                    if (f.x > w + 8) f.x = -8; else if (f.x < -8) f.x = w + 8;
                    ctx.moveTo(f.x + f.r, f.y);
                    ctx.arc(f.x, f.y, f.r, 0, 6.2832);
                }
                ctx.fill();
            }
            /* shed flakes if drawing or frame pacing is slow */
            cost = cost * 0.9 + (performance.now() - s) * 0.1;
            slow = slow * 0.9 + (gap > 50 ? 1 : 0) * 0.1;
            if ((cost > 3 || slow > 0.5) && target > 20) target -= 2;
        }
        requestAnimationFrame(tick);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', snow); else snow();
})();

/* Popup (modal) open/close: original site44 popup scale+rise entrance, scroll lock, focus restore. */
(function () {
    var css =
        '.modal{background:rgba(0,0,0,.92);transition:opacity .35s,visibility .35s}' +
        '.modal.active,.modal.open{opacity:1;visibility:visible;pointer-events:auto}' +
        '.modal .modal-content{opacity:0;transform:scale(.92) translateY(26px);transition:opacity .4s cubic-bezier(.16,1,.3,1),transform .45s cubic-bezier(.16,1,.3,1)}' +
        '.modal.active .modal-content,.modal.open .modal-content{opacity:1;transform:scale(1) translateY(0)}' +
        '#video-options-list,#video-box,.bm-body-slot{transition:opacity 200ms ease-out,transform 220ms cubic-bezier(.16,1,.3,1)}' +
        '#video-options-list.is-swapping,#video-box.is-swapping,.bm-body-slot.is-swapping{opacity:.35;transform:scale(.99);transition:none}' +
        '@keyframes bwMediaSwap{from{opacity:.35;transform:scale(.99)}to{opacity:1;transform:scale(1)}}' +
        '.bw-swap{animation:bwMediaSwap 220ms cubic-bezier(.16,1,.3,1) both}' +
        'body.modal-open{overflow:hidden}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var lastFocus = null;
    function sync(modal) {
        var open = modal.classList.contains('active') || modal.classList.contains('open');
        var any = document.querySelector('.modal.active, .modal.open');
        document.body.classList.toggle('modal-open', !!any);
        if (open) {
            if (!modal.__bwOpen) {
                modal.__bwOpen = true;
                if (!lastFocus) lastFocus = document.activeElement;
                var closeBtn = modal.querySelector('button[aria-label="Close"], .gallery-close');
                var card = modal.querySelector('.modal-content');
                if (closeBtn && typeof closeBtn.focus === 'function') {
                    requestAnimationFrame(function () { try { closeBtn.focus({ preventScroll: true }); } catch (e) {} });
                } else if (card) {
                    card.setAttribute('tabindex', '-1');
                    try { card.focus({ preventScroll: true }); } catch (e) {}
                }
            }
        } else if (modal.__bwOpen) {
            modal.__bwOpen = false;
            if (!any && lastFocus && lastFocus.focus && document.contains(lastFocus)) {
                var target = lastFocus;
                lastFocus = null;
                try { target.focus({ preventScroll: true }); } catch (e) {}
            }
        }
    }
    function init() {
        var mo = new MutationObserver(function (list) {
            list.forEach(function (m) { if (m.target.classList.contains('modal')) sync(m.target); });
        });
        document.querySelectorAll('.modal').forEach(function (m) {
            mo.observe(m, { attributes: true, attributeFilter: ['class'] });
            sync(m);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            var open = document.querySelectorAll('.modal.active, .modal.open');
            if (open.length) {
                var top = open[open.length - 1];
                top.classList.remove('active');
                top.classList.remove('open');
            }
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();