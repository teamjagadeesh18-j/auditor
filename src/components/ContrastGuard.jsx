import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function parseRgba(str) {
  const match = String(str).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!match) return null;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] !== undefined ? Number(match[4]) : 1,
  };
}

function compositeOver(fg, bg) {
  const a = fg.a ?? 1;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(c1, c2) {
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getEffectiveBackground(el) {
  const layers = [];
  let node = el;
  while (node && node.nodeType === 1) {
    const bg = parseRgba(window.getComputedStyle(node).backgroundColor);
    if (bg && bg.a > 0) {
      layers.push(bg);
      if (bg.a >= 0.999) break;
    }
    node = node.parentElement;
  }
  let base = { r: 12, g: 22, b: 18, a: 1 };
  for (let i = layers.length - 1; i >= 0; i -= 1) {
    base = compositeOver(layers[i], base);
  }
  return base;
}

export function ContrastGuard() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!import.meta.env.DEV) return undefined;

    const timer = window.setTimeout(() => {
      const selector =
        'h1,h2,h3,h4,h5,h6,p,li,a,dt,dd,label,th,td,blockquote,figcaption,small,button';
      const nodes = document.querySelectorAll(selector);
      const failures = [];

      nodes.forEach((el) => {
        if (el.getAttribute('aria-hidden') === 'true') return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const hasDirectText = Array.from(el.childNodes).some(
          (n) => n.nodeType === 3 && n.textContent.trim().length > 0
        );
        if (!hasDirectText) return;

        const style = window.getComputedStyle(el);
        if (style.visibility === 'hidden' || style.opacity === '0') return;

        const fgRaw = parseRgba(style.color);
        if (!fgRaw || fgRaw.a === 0) return;

        const bg = getEffectiveBackground(el);
        const fg = fgRaw.a < 1 ? compositeOver(fgRaw, bg) : fgRaw;
        const ratio = contrastRatio(fg, bg);

        const fontSize = parseFloat(style.fontSize) || 16;
        const fontWeight = parseInt(style.fontWeight, 10) || 400;
        const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
        const minRatio = isLarge ? 3.0 : 4.5;

        if (ratio < minRatio) {
          el.style.outline = '2px solid var(--terracotta)';
          failures.push({
            element: el.tagName.toLowerCase() + (el.className ? `.${String(el.className).split(' ')[0]}` : ''),
            text: el.textContent.trim().slice(0, 48),
            ratio: Number(ratio.toFixed(2)),
            required: minRatio,
            color: style.color,
            background: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
          });
        }
      });

      if (failures.length > 0) {
        console.warn(`[ContrastGuard] ${failures.length} contrast failure(s) on ${pathname}:`, failures);
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
