'use client';

import { useRef, useEffect, useCallback } from 'react';

/* ── Config ── */
const R            = 32;   // hex circumradius px — bigger = more prominent
const GAP          = 1.5;  // gap between cells (inner radius = R - GAP)
const HOVER_R      = 210;  // mouse influence radius px
const LERP         = 0.065; // smoothing factor — lower = more fluid/honey-like
const BASE_STROKE  = 0.16; // base stroke opacity (more prominent than before)
const MAX_FILL     = 0.20; // max fill alpha at cursor
const MAX_STROKE   = 0.62; // max stroke alpha at cursor

/* ── Geometry ── */
interface Cell { cx: number; cy: number }

/** Pointy-top hex vertices as SVG points string */
function hexPts(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

/** Generate hex centres to cover w × h at radius r */
function buildGrid(w: number, h: number, r: number): Cell[] {
  const colStep = r * Math.sqrt(3);   // horizontal spacing between centres
  const rowStep = r * 1.5;            // vertical spacing between rows
  const cols = Math.ceil(w / colStep) + 3;
  const rows = Math.ceil(h / rowStep) + 3;
  const cells: Cell[] = [];
  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      // odd rows offset by half a column width
      const cx = col * colStep + (row % 2 !== 0 ? colStep / 2 : 0);
      const cy = row * rowStep;
      cells.push({ cx, cy });
    }
  }
  return cells;
}

export default function HoneycombBg() {
  const svgRef   = useRef<SVGSVGElement>(null);
  const polysRef = useRef<SVGPolygonElement[]>([]);
  const cellsRef = useRef<Cell[]>([]);
  /** Raw mouse coords in SVG space */
  const mouse  = useRef({ x: -9999, y: -9999 });
  /** Smoothed position (lerps toward mouse each frame) */
  const smooth = useRef({ x: -9999, y: -9999 });
  const rafId  = useRef<number>(0);

  /* ── RAF render loop — runs at 60 fps, no React state involved ── */
  const render = useCallback(() => {
    // Lerp smooth position toward actual mouse
    const sx = smooth.current.x + (mouse.current.x - smooth.current.x) * LERP;
    const sy = smooth.current.y + (mouse.current.y - smooth.current.y) * LERP;
    smooth.current = { x: sx, y: sy };

    const polys = polysRef.current;
    const cells = cellsRef.current;

    for (let i = 0; i < polys.length; i++) {
      const { cx, cy } = cells[i];
      const dist = Math.hypot(sx - cx, sy - cy);
      const t    = Math.max(0, 1 - dist / HOVER_R);

      // Quadratic falloff keeps glow concentrated near cursor
      const ease    = t * t;
      const fillA   = (ease * MAX_FILL).toFixed(3);
      const strokeA = (BASE_STROKE + ease * (MAX_STROKE - BASE_STROKE)).toFixed(3);

      // Direct style mutation — no React reconciliation
      const p = polys[i];
      p.style.fill   = `rgba(200,136,42,${fillA})`;
      p.style.stroke = `rgba(200,136,42,${strokeA})`;
    }

    rafId.current = requestAnimationFrame(render);
  }, []);

  /* ── Setup: build grid, create DOM elements, attach listeners ── */
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const cells = buildGrid(w, h, R);
    cellsRef.current = cells;

    // Build all polygons in a document fragment — single reflow
    const frag  = document.createDocumentFragment();
    const polys: SVGPolygonElement[] = [];

    cells.forEach(({ cx, cy }) => {
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      poly.setAttribute('points', hexPts(cx, cy, R - GAP));
      poly.style.fill        = 'rgba(200,136,42,0)';
      poly.style.stroke      = `rgba(200,136,42,${BASE_STROKE})`;
      poly.style.strokeWidth = '1';
      frag.appendChild(poly);
      polys.push(poly);
    });

    svg.appendChild(frag);
    polysRef.current = polys;

    /* Mouse tracking — convert to SVG-relative coords */
    const onMove = (e: MouseEvent) => {
      const rect = svg.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      // Let smooth position glide away gracefully
      mouse.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    rafId.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      // Teardown SVG children
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      polysRef.current = [];
      cellsRef.current = [];
    };
  }, [render]);

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
