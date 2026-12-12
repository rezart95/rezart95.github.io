(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = new Intl.NumberFormat('en-US');

  // Key figures settle once: digits run from just below the real value up to it.
  const settle = (el) => {
    const to = Number(el.dataset.to);
    const from = Math.round(to * 0.9);
    const dur = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      el.textContent = fmt.format(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const figures = document.querySelector('.figures');
  if (figures && !reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      figures.querySelectorAll('.num').forEach(settle);
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(figures);
  }

  // Cover orbit, after the GitHub banner (rezart95/tools/banner/generate.py): an
  // instrument ring, three tilted orbits whose satellites carry the parts of
  // agentic work, and a 3D neural network spinning on its flow axis at the core.
  const orbit = document.getElementById('orbit');
  if (orbit) {
    const NS = 'http://www.w3.org/2000/svg';
    const W = 560, H = 360, CX = 280, CY = 180, S = 0.85;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('aria-hidden', 'true');
    const el = (name, attrs, parent = svg) => {
      const n = document.createElementNS(NS, name);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      parent.appendChild(n);
      return n;
    };
    const f = (v) => v.toFixed(1);
    const rad = (d) => (d * Math.PI) / 180;

    // Instrument ring: a tick every 3 degrees, a long one every 30.
    const R = 200 * S;
    let shortT = '', longT = '';
    for (let k = 0; k < 360; k += 3) {
      const t = rad(k), long = k % 30 === 0, r2 = R + (long ? 9 : 4) * S;
      const seg = `M${f(CX + R * Math.cos(t))} ${f(CY + R * Math.sin(t))}L${f(CX + r2 * Math.cos(t))} ${f(CY + r2 * Math.sin(t))}`;
      if (long) longT += seg; else shortT += seg;
    }
    el('path', { d: shortT, class: 'orb__tick' });
    el('path', { d: longT, class: 'orb__tick orb__tick--long' });

    // Orbits: rx, ry, tilt, seconds per turn, first phase, satellite radius, satellites.
    const ORBITS = [
      { rx: 266, ry: 102, tilt: -12, dur: 80, ph: 0.03, br: 4.6, sats: [['AGENTS', true], ['MCP'], ['EVALS'], ['GUARDRAILS']] },
      { rx: 194, ry: 78, tilt: 13, dur: 54, ph: 0.2, br: 4.0, sats: [['RAG'], ['TOOLS'], ['FINE-TUNING']] },
      { rx: 126, ry: 54, tilt: -6, dur: 34, ph: 0.42, br: 3.5, sats: [['MEMORY'], ['CONTEXT'], ['EMBEDDINGS']] },
    ].map((o) => ({ ...o, rx: o.rx * S, ry: o.ry * S, br: o.br * S }));
    const pt = (o, u) => {
      const ct = Math.cos(rad(o.tilt)), st = Math.sin(rad(o.tilt)), x = o.rx * Math.cos(u), y = o.ry * Math.sin(u);
      return [CX + x * ct - y * st, CY + x * st + y * ct];
    };
    const depth = (u) => (1 + Math.sin(u)) / 2;
    const half = (o, front) => {
      const p0 = pt(o, 0), p1 = pt(o, Math.PI), [a0, a1] = front ? [p0, p1] : [p1, p0];
      return `M${f(a0[0])} ${f(a0[1])}A${f(o.rx)} ${f(o.ry)} ${o.tilt} 0 1 ${f(a1[0])} ${f(a1[1])}`;
    };
    for (const o of ORBITS) el('path', { d: half(o, false), class: 'orb__back' });

    // Core: a 3D neural network (layers 3-6-6-3) spinning on its flow axis.
    const LAYERS = [[-56, 3, 15, 60], [-19, 6, 31, 0], [19, 6, 31, 30], [56, 3, 15, 0]];
    const NODES = [];
    const NS_ = S * 1.3;
    LAYERS.forEach(([x, n, r, off], li) => { for (let k = 0; k < n; k++) NODES.push([li, x * NS_, r * NS_, rad(off + (360 * k) / n)]); });
    const EDGES = [];
    NODES.forEach((A, i) => NODES.forEach((B, k) => { if (B[0] === A[0] + 1) EDGES.push([i, k]); }));
    const YAW = rad(28), PITCH = rad(-12), FOC = 340;
    const project = (x, y, z) => {
      const x1 = x * Math.cos(YAW) + z * Math.sin(YAW), z1 = -x * Math.sin(YAW) + z * Math.cos(YAW);
      const y2 = y * Math.cos(PITCH) - z1 * Math.sin(PITCH), z2 = y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
      const p = FOC / (FOC - z2);
      return [CX + x1 * p, CY - y2 * p, z2];
    };
    const frame = (s) => NODES.map(([, x, r, t]) => project(x, r * Math.cos(t + s), r * Math.sin(t + s)));
    let ZMIN = Infinity, ZMAX = -Infinity;
    for (let k = 0; k <= 24; k++) for (const p of frame((rad(120) * k) / 24)) { ZMIN = Math.min(ZMIN, p[2]); ZMAX = Math.max(ZMAX, p[2]); }
    const dn = (z) => (z - ZMIN) / (ZMAX - ZMIN);
    const net = el('g', { class: 'orb__net' });
    for (const [x, , r] of LAYERS) {
      const ring = [];
      for (let i = 0; i <= 60; i++) { const q = project(x * NS_, r * NS_ * Math.cos((2 * Math.PI * i) / 60), r * NS_ * Math.sin((2 * Math.PI * i) / 60)); ring.push(`${f(q[0])} ${f(q[1])}`); }
      el('path', { d: 'M' + ring.join('L'), class: 'orb__ring' }, net);
    }
    const edges = el('path', { class: 'orb__edge' }, net);
    const layerG = LAYERS.map((_, li) => el('g', { class: `orb__layer orb__layer--${li}` }, net));
    const nodeEls = NODES.map(([li]) => el('circle', { class: 'orb__neuron' }, layerG[li]));

    for (const o of ORBITS) el('path', { d: half(o, true), class: 'orb__front' });

    // Satellites with their keywords.
    const sats = [];
    for (const o of ORBITS) {
      o.sats.forEach(([word, gold], i) => {
        const g = el('g', { class: 'orb__sat' + (gold ? ' orb__sat--gold' : '') });
        const halo = el('circle', { r: f(o.br * 2.6), class: 'orb__halo' }, g);
        const dot = el('circle', { class: 'orb__dot' }, g);
        const label = el('text', { class: 'orb__label', 'text-anchor': 'middle' }, g);
        label.textContent = word;
        sats.push({ o, u0: 2 * Math.PI * (o.ph + i / o.sats.length), g, halo, dot, label });
      });
    }

    const place = (time) => {
      const sec = time / 1000;
      const F = frame((rad(120) * sec) / 15);
      edges.setAttribute('d', 'M' + EDGES.map(([i, k]) => `${f(F[i][0])} ${f(F[i][1])}L${f(F[k][0])} ${f(F[k][1])}`).join('M'));
      nodeEls.forEach((n, i) => {
        const d = dn(F[i][2]);
        n.setAttribute('cx', f(F[i][0])); n.setAttribute('cy', f(F[i][1]));
        n.setAttribute('r', (2.2 + 2.2 * d).toFixed(2)); n.setAttribute('opacity', (0.45 + 0.55 * d).toFixed(2));
      });
      for (const s of sats) {
        const u = s.u0 + (2 * Math.PI * sec) / s.o.dur, [x, y] = pt(s.o, u), d = depth(u);
        s.g.setAttribute('opacity', (0.42 + 0.58 * d).toFixed(2));
        s.halo.setAttribute('cx', f(x)); s.halo.setAttribute('cy', f(y));
        s.dot.setAttribute('cx', f(x)); s.dot.setAttribute('cy', f(y));
        s.dot.setAttribute('r', (s.o.br * (0.68 + 0.55 * d)).toFixed(2));
        s.label.setAttribute('x', f(x)); s.label.setAttribute('y', f(y - s.o.br - 8));
      }
    };

    orbit.appendChild(svg);
    place(0);
    if (!reduced) {
      let raf = 0, visible = false;
      const start = performance.now();
      const loop = (now) => { place(now - start); raf = requestAnimationFrame(loop); };
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !visible) { visible = true; raf = requestAnimationFrame(loop); }
        else if (!entry.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf); }
      }).observe(orbit);
    }
  }

  // CV viewer: the CV links open the PDF in a dialog, drawn by pdf.js (loaded on
  // first open), with a direct download. Without the dialog API the links still
  // open the PDF as before.
  const viewer = document.getElementById('cv-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const PDF = 'Rezart_Abazi_AI_Engineer.pdf';
    const pagesEl = viewer.querySelector('[data-cv-pages]');
    let doc = null, loading = null, drawnWidth = 0, drawing = null;

    const load = () => loading || (loading = (async () => {
      const pdfjs = await import('./assets/vendor/pdfjs/pdf.min.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = 'assets/vendor/pdfjs/pdf.worker.min.mjs';
      doc = await pdfjs.getDocument({ url: PDF, disableRange: true, disableStream: true }).promise;
    })());

    const draw = async () => {
      const style = getComputedStyle(pagesEl);
      const width = Math.min(794, pagesEl.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
      if (!doc || Math.abs(width - drawnWidth) < 2) return;
      drawnWidth = width;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const canvases = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale: (width / page.getViewport({ scale: 1 }).width) * dpr });
        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', `CV, page ${i} of ${doc.numPages}`);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        canvases.push(canvas);
      }
      pagesEl.replaceChildren(...canvases);
    };
    // catch: one failed draw must not block every later redraw.
    const redraw = () => (drawing = (drawing || Promise.resolve()).catch(() => {}).then(draw));

    const fail = () => {
      loading = null;
      drawnWidth = 0;
      const p = document.createElement('p');
      p.className = 'cv-viewer__status';
      p.innerHTML = `The CV could not be shown here. <a href="${PDF}" target="_blank" rel="noopener">Open the PDF</a>.`;
      pagesEl.replaceChildren(p);
    };

    const open = async () => {
      viewer.showModal();
      try { await load(); await redraw(); } catch (err) { fail(); }
    };

    document.querySelectorAll('a[data-cv]').forEach((a) => a.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open();
    }));
    viewer.querySelector('[data-cv-close]').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      if (!viewer.open || !doc) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(redraw, 200);
    });
  }

  // Share: the phone's (or the system's) share sheet where there is one, otherwise
  // copy the link. Hidden without JavaScript, since it cannot work there.
  const shareBtn = document.querySelector('[data-share]');
  if (shareBtn) {
    const data = {
      title: 'Rezart Abazi · Senior AI Engineer',
      text: 'Rezart Abazi, Senior AI Engineer: production AI agents, multi-agent systems and RAG.',
      url: 'https://rezart95.github.io/',
    };
    const canShare = typeof navigator.share === 'function';
    const canCopy = !!(navigator.clipboard && window.isSecureContext);
    if (canShare || canCopy) {
      shareBtn.hidden = false;
      const glyph = shareBtn.querySelector('use');
      const status = document.querySelector('[data-share-status]');
      let reset = 0;
      shareBtn.addEventListener('click', async () => {
        if (canShare) {
          try { await navigator.share(data); } catch (err) { /* closed without sharing */ }
          return;
        }
        try {
          await navigator.clipboard.writeText(data.url);
          glyph.setAttribute('href', '#i-check');
          shareBtn.setAttribute('aria-label', 'Link copied');
          shareBtn.title = 'Link copied';
          if (status) status.textContent = 'Link copied to the clipboard';
          clearTimeout(reset);
          reset = setTimeout(() => {
            glyph.setAttribute('href', '#i-share');
            shareBtn.setAttribute('aria-label', 'Share this website');
            shareBtn.title = 'Share';
            if (status) status.textContent = '';
          }, 2000);
        } catch (err) { /* clipboard refused */ }
      });
    }
  }

  // Installable app: cache the site for offline use.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
