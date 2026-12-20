import { useCallback, useEffect, useRef, useState } from 'react';
import { LOOKS } from '../data.js';
import { ArrowLeft, ArrowRight } from '../icons.jsx';

const N = LOOKS.length;
const CALM = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wrap = (x, n) => ((x % n) + n) % n;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const STOPS_DESKTOP = {
  kx: [-0.10, 0.43, 0.74, 0.92, 1.03, 1.10],
  ks: [0.86, 1.00, 0.80, 0.63, 0.49, 0.38],
  kb: [0, 0, 2, 5, 9, 12],
  ko: [0, 1, 0.82, 0.45, 0.18, 0]
};
const STOPS_MOBILE = {
  kx: [-0.08, 0.45, 0.79, 0.98, 1.10, 1.16],
  ks: [0.86, 0.94, 0.76, 0.60, 0.46, 0.36],
  kb: [0, 0, 2, 5, 9, 12],
  ko: [0, 1, 0.80, 0.42, 0.15, 0]
};

export default function Looks() {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const sizeRef = useRef({ W: 0, H: 0, baseW: 0, baseH: 0, small: false });
  const pRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const cacheRef = useRef(LOOKS.map(() => ({ t: '', f: '', o: '', z: '' })));
  const dragRef = useRef({ dragging: false, startX: 0, startTarget: 0, moved: 0 });

  const paint = useCallback(() => {
    const { W, H, baseW, baseH, small } = sizeRef.current;
    if (!W || !H) return;
    const S = small ? STOPS_MOBILE : STOPS_DESKTOP;
    const bottomY = H * 0.94;
    for (let i = 0; i < N; i += 1) {
      const card = cardRefs.current[i];
      if (!card) continue;
      let d = wrap(i - pRef.current, N);
      if (d > N - 1) d -= N;
      const k = clamp(d + 1, 0, N);
      const a = Math.min(Math.floor(k), N - 1);
      const b = Math.min(a + 1, N);
      const t = k - a;
      const mix = (arr) => arr[a] + (arr[b] - arr[a]) * t;
      const s = mix(S.ks);
      const x = mix(S.kx) * W - (baseW * s) / 2;
      const y = bottomY - baseH * s;
      const blur = mix(S.kb) / s;
      const filter = blur < 0.2 ? 'none' : `blur(${blur.toFixed(1)}px)`;
      const opacity = mix(S.ko).toFixed(3);
      const z = String(120 - Math.round(d * 10));
      const transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;
      const c = cacheRef.current[i];
      if (transform !== c.t) { card.style.transform = transform; c.t = transform; }
      if (filter !== c.f) { card.style.filter = filter; c.f = filter; }
      if (opacity !== c.o) { card.style.opacity = opacity; c.o = opacity; }
      if (z !== c.z) { card.style.zIndex = z; c.z = z; }
    }
  }, []);

  const frame = useCallback((now) => {
    rafRef.current = 0;
    if (CALM) {
      pRef.current = targetRef.current;
    } else {
      if (!lastRef.current) lastRef.current = now;
      const dt = Math.min(50, now - lastRef.current);
      lastRef.current = now;
      pRef.current += (targetRef.current - pRef.current) * (1 - Math.exp(-dt * 0.008));
      if (Math.abs(targetRef.current - pRef.current) < 0.0007) pRef.current = targetRef.current;
    }
    paint();
    if (pRef.current !== targetRef.current) {
      rafRef.current = requestAnimationFrame(frame);
    } else {
      lastRef.current = 0;
    }
  }, [paint]);

  const kick = useCallback(() => {
    if (!rafRef.current) {
      lastRef.current = 0;
      rafRef.current = requestAnimationFrame(frame);
    }
  }, [frame]);

  const setTargetValue = useCallback((value) => {
    targetRef.current = value;
    const idx = wrap(Math.round(value), N);
    setActive((prev) => (prev === idx ? prev : idx));
    kick();
  }, [kick]);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const small = window.innerWidth <= 991;
    const baseH = H * 0.92;
    const baseW = baseH * 0.75;
    sizeRef.current = { W, H, baseW, baseH, small };
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.width = `${baseW}px`;
        card.style.height = `${baseH}px`;
      }
    });
    paint();
  }, [paint]);

  useEffect(() => {
    const stage = stageRef.current;
    measure();
    if (!stage) return undefined;
    let ro;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(measure);
      ro.observe(stage);
    } else {
      window.addEventListener('resize', measure);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', measure);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [measure]);

  const step = (dir) => setTargetValue(Math.round(targetRef.current) + dir);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const drag = dragRef.current;
    drag.dragging = true;
    drag.moved = 0;
    drag.startX = e.clientX;
    drag.startTarget = targetRef.current;
    stageRef.current?.classList.add('is-dragging');
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  };

  const onPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.dragging) return;
    const dx = e.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    const { W, small } = sizeRef.current;
    const pull = Math.max(120, W * (small ? 0.36 : 0.3));
    setTargetValue(drag.startTarget - dx / pull);
  };

  const release = (e) => {
    const drag = dragRef.current;
    if (!drag.dragging) return;
    drag.dragging = false;
    stageRef.current?.classList.remove('is-dragging');
    if (drag.moved < 6 && e.type === 'pointerup') {
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const card = hit && hit.closest ? hit.closest('.look-card') : null;
      if (card) {
        const i = Number(card.dataset.i);
        const current = wrap(Math.round(targetRef.current), N);
        const d = wrap(i - current, N);
        if (d > 0 && d < N) {
          setTargetValue(Math.round(targetRef.current) + d);
          return;
        }
      }
    }
    setTargetValue(Math.round(targetRef.current));
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  const look = LOOKS[active];

  return (
    <section className="looks" id="looks" aria-labelledby="looks-title">
      <div className="container">
        <div className="section-head section-head--dark reveal">
          <div>
            <h2 className="section-title" id="looks-title">Previous work,<br /><em>up close.</em></h2>
          </div>
          <p className="section-lede">A selection of finished looks from previous clients. Drag through the line or use the arrows to see each one.</p>
        </div>

        <div className="lookbook reveal">
          <div className="look-copy">
            <div className="look-count" aria-hidden="true">
              <span id="lookCurrent">{String(active + 1).padStart(2, '0')}</span>
              <span className="look-total">/ {String(N).padStart(2, '0')}</span>
            </div>
            <div className="look-text is-swapping" key={active} id="lookText" aria-live="polite">
              <p className="look-cat" id="lookCat">{look.cat}</p>
              <h3 id="lookName">{look.name}</h3>
              <p id="lookDesc">{look.desc}</p>
            </div>
            <div className="look-controls">
              <button type="button" className="look-btn" id="lookPrev" aria-label="Previous look" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              <button type="button" className="look-btn" id="lookNext" aria-label="Next look" onClick={() => step(1)}>
                <ArrowRight />
              </button>
              <span className="look-hint">Drag or use ← →</span>
            </div>
            <div className="look-progress" aria-hidden="true">
              <span id="lookBar" style={{ width: `${((active + 1) / N) * 100}%` }} />
            </div>
          </div>

          <div
            className="look-stage"
            id="lookStage"
            ref={stageRef}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Previous makeup work. Use the left and right arrow keys to move between looks."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={release}
            onPointerCancel={release}
            onKeyDown={onKeyDown}
            onDragStart={(e) => e.preventDefault()}
          >
            <div className="look-track" id="lookTrack">
              {LOOKS.map((item, i) => (
                <figure
                  key={item.src}
                  className="look-card"
                  data-i={i}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  aria-hidden={i === active ? 'false' : 'true'}
                >
                  <img src={item.src} alt={item.alt} width="900" height={i === 0 ? '1600' : '1200'} loading="lazy" decoding="async" draggable="false" />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
