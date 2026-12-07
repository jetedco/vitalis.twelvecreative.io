'use strict';
/* Shared by the Discovery Materials page, the build-your-own page and the team page: names, wording, the last-page engine and saving files. */
(function () {
  const BASE = window.VT_BASE || '', M = window.VT_M, V = '?v=' + M.v;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') e.textContent = v; else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); } kids.flat().forEach(k => k && e.append(k)); return e; };
  const ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11"/></svg>';
  const LOCK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2"/></svg>';
  const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.6l3.2 3.2L13 4.8"/></svg>';
  const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const SHORT = { en: 'English', es: 'Español', pt: 'Português', ru: 'Русский' };   // what the language buttons say
  const LANGS = { en: ['English', 'English'], es: ['Español', 'Spanish'], pt: ['Português (Brasil)', 'Portuguese (Brazil)'], ru: ['Русский', 'Russian'] };
  // File names: in the file's own language, "Vitalis Tower" second, and no two downloads start with the same word.
  const NAME = {
    primary: { en: 'Primary Brochure', es: 'Folleto Principal', pt: 'Folheto Principal', ru: 'Основная брошюра' },
    fifth: { en: 'The Fifth Floor Brochure', es: 'Quinto Piso', pt: '5º Andar', ru: 'Пятый этаж' },
    flyer: { en: 'Flyer The Fifth', es: 'Volante The Fifth', pt: 'Panfleto The Fifth', ru: 'Флаер The Fifth' },
    presentation: { en: 'Presentation', es: 'Presentación', pt: 'Apresentação', ru: 'Презентация' }
  };
  const fileName = (doc, lang, who, ext) => [NAME[doc][lang], 'Vitalis Tower', who, LANGS[lang][0]].filter(Boolean).join(' - ') + '.' + ext;
  // Wording on the brochure's last page, per language.
  const TXT = {
    en: { adv: ['YOUR ADVISOR', 'YOUR ADVISOR'], cell: 'CELL', email: 'EMAIL', sales: 'Sales Executive' },
    es: { adv: ['SU ASESORA', 'SU ASESOR'], cell: 'CEL.', email: 'EMAIL', sales: 'Ejecutiva de ventas' },
    pt: { adv: ['SUA CONSULTORA', 'SEU CONSULTOR'], cell: 'CEL.', email: 'E-MAIL', sales: 'Executiva de vendas' },
    ru: { adv: ['ВАШ КОНСУЛЬТАНТ', 'ВАШ КОНСУЛЬТАНТ'], cell: 'МОБ.', email: 'E-MAIL', sales: 'Менеджер по продажам' }
  };
  const mb = rel => { const b = M.files[rel]; return b >= 1e6 ? (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + ' MB' : Math.round(b / 1e3) + ' KB'; };
  const dlBtn = (label, onclick) => { const b = el('button', { type: 'button', className: 'b', onclick }); b.innerHTML = ICON; b.append(label); return b; };

  /* ---------- The few parts every page is made of: language buttons and one-line rows ---------- */
  const getLang = () => { try { const s = localStorage.getItem('vt-lang'); if (s && LANGS[s]) return s; } catch (e) {} return 'en'; };
  const keepLang = k => { try { localStorage.setItem('vt-lang', k); } catch (e) {} };
  function langBar(box, cur, pick) { box.textContent = ''; for (const k of Object.keys(LANGS)) box.append(el('button', { type: 'button', className: 'lang', lang: k, 'aria-pressed': String(k === cur), text: SHORT[k], onclick: () => pick(k) })); }
  function row(label, icon, attrs) { const e = el(attrs.href ? 'a' : 'button', Object.assign({ className: 'row' }, attrs.href ? {} : { type: 'button' }, attrs), el('span', { text: label })), i = el('i'); i.innerHTML = icon; e.append(i); return e; }
  function ticked(r) { const i = r.querySelector('i'), was = i.innerHTML; if (r.classList.contains('done')) return; i.innerHTML = CHECK; r.classList.add('done'); setTimeout(() => { i.innerHTML = was; r.classList.remove('done'); }, 2600); }

  /* ---------- Saving files ---------- */
  function saveUrl(url, name) { const a = el('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); }
  function saveBytes(bytes, name) { const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); saveUrl(url, name); setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000); return url; }

  // After a brochure is built: start the download, leave a way to get it again, and on phones offer the share sheet (Save to Files, WhatsApp, Messages).
  function deliver(statusEl, bytes, name, msg) {
    const url = saveBytes(bytes, name); statusEl.className = 'status'; statusEl.textContent = msg + ' '; statusEl.append(el('a', { href: url, download: name, text: 'Download again' }));
    try { const file = new File([bytes], name, { type: 'application/pdf' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) statusEl.append(' · ', el('button', { type: 'button', className: 'linkbtn', text: 'Share or save it', onclick: () => navigator.share({ files: [file], title: name }).catch(() => {}) })); } catch (e) {}
  }

  /* ---------- Last-page engine: one layout, drawn as the preview (SVG) and into the PDF ---------- */
  const C = { gold: '#CC924E', navy: '#172030', body: '#2A3345', brown: '#8A5D25', role: '#6B6F78' };
  const glyphs = () => new Promise(res => { const t = () => window.VT_GLYPHS ? res(window.VT_GLYPHS) : setTimeout(t, 40); t(); });
  function advances(str, size, wt, ls) {          // x offset of every letter, with the typeface's own pair kerning
    const F = window.VT_GLYPHS[wt], a = Array.from(str), out = []; let x = 0;
    for (let i = 0; i < a.length; i++) { const g = F.g[a[i]] || F.g['?']; out.push([x, g[1]]); x += (g[0] + (i < a.length - 1 ? (F.k[a[i] + a[i + 1]] || 0) : 0)) * size / 1000 + ls; }
    return { glyphs: out, width: x - (a.length ? ls : 0) };
  }
  const tw = (s, size, wt, ls) => advances(s, size, wt, ls).width;
  const unsupported = s => Array.from(new Set(Array.from(s).filter(c => !window.VT_GLYPHS[400].g[c])));
  function nameLines(name, lang) {
    const u = name.trim().replace(/\s+/g, ' ').toLocaleUpperCase(lang); if (!u) return [''];
    if (tw(u, 19, 500, .76) <= 262 || !u.includes(' ')) return [u];
    const w = u.split(' '); let best = null;
    for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(tw(a, 19, 500, .76), tw(b, 19, 500, .76)); if (!best || m < best[0]) best = [m, a, b]; }
    return [best[1], best[2]];
  }
  function layout(kind, lang, p) {                // positions are page pixels (1056 x 816), the same numbers the brochures were built with
    const top = kind === 'fifth' ? 214 : 200, t = TXT[lang], ops = [];
    const T = (x, base, size, wt, ls, color, str) => { if (str) ops.push({ x, base, size, wt, ls, color, str }); };
    const fit = (str, size, wt, max, min) => { while (tw(str, size, wt, 0) > max && size > min) size -= .25; return size; };
    T(748, top + 12, 10, 600, 3, C.gold, t.adv[p.male ? 1 : 0]);
    const lines = p.lines || nameLines(p.name || '', lang); let ns = 19;
    while (Math.max(...lines.map(l => tw(l, ns, 500, .76 * ns / 19))) > 262 && ns > 11) ns -= .25;
    let y;
    if (lines.length === 1) { T(748, top + 46, ns, 500, .76 * ns / 19, C.navy, lines[0]); y = [75, 117, 143]; }
    else { T(748, top + 44, ns, 500, .76 * ns / 19, C.navy, lines[0]); T(748, top + 67, ns, 500, .76 * ns / 19, C.navy, lines[1]); y = [93, 126, 151]; }
    if (p.role) T(748, top + y[0], fit(p.role, 13, 400, 262, 9), 400, 0, C.role, p.role); else y = [0, y[1] - 14, y[2] - 14];
    T(748, top + y[1], 9, 600, 1.98, C.brown, t.cell); T(800, top + y[1] + 1, fit(p.cell || '', 14, 400, 232, 9), 400, 0, C.body, p.cell);
    T(748, top + y[2], 9, 600, 1.98, C.brown, t.email); T(800, top + y[2] + 1, fit(p.email || '', 14, 400, 232, 8), 400, 0, C.body, p.email);
    return { top, ops };
  }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function drawPreview(svg, kind, lang, p, photoUrl) {
    const { top, ops } = layout(kind, lang, p); const s = (n, a) => { const e = document.createElementNS(SVGNS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    svg.textContent = '';
    svg.append(s('image', { href: `${BASE}assets/last/${lang}-${kind}.jpg${V}`, x: 0, y: 0, width: 1056, height: 816 }));
    if (photoUrl) svg.append(s('image', { href: photoUrl, x: 590, y: top, width: 134, height: 160, preserveAspectRatio: 'xMidYMid slice' }));
    else { svg.append(s('rect', { x: 590.5, y: top + .5, width: 133, height: 159, fill: '#EFE9DC', stroke: '#C9BFA9', 'stroke-dasharray': '4 4' })); const tx = s('text', { x: 657, y: top + 84, 'text-anchor': 'middle', 'font-size': 11, 'font-family': 'Montserrat, Arial, sans-serif', fill: '#8A8C92' }); tx.textContent = 'Your photo'; svg.append(tx); }
    for (const o of ops) for (const [dx, d] of advances(o.str, o.size, o.wt, o.ls).glyphs) if (d) svg.append(s('path', { d, fill: o.color, transform: `translate(${(o.x + dx).toFixed(2)} ${o.base}) scale(${o.size / 1000})` }));
  }
  const cache = new Map();
  async function bytesOf(rel) { if (!cache.has(rel)) { const r = await fetch(BASE + rel + V); if (!r.ok) throw new Error('Could not load ' + rel); cache.set(rel, new Uint8Array(await r.arrayBuffer())); } return cache.get(rel); }
  let libP; const pdfLib = () => libP || (libP = new Promise((res, rej) => { const s = el('script', { src: BASE + 'assets/pdf-lib.min.js' }); s.onload = () => res(window.PDFLib); s.onerror = () => rej(new Error('Could not load the PDF tools')); document.head.append(s); }));
  async function buildPdf(kind, lang, p, jpeg) {
    const [L, tpl] = await Promise.all([pdfLib(), bytesOf(`tpl/${lang}/${kind}.pdf`), glyphs()]);
    const pdf = await L.PDFDocument.load(tpl, { updateMetadata: false }), pages = pdf.getPages(), page = pages[pages.length - 1], K = .75, Y = v => 612 - v * K;
    const { top, ops } = layout(kind, lang, p), img = await pdf.embedJpg(jpeg);
    const bx = 590 * K, bw = 134 * K, bh = 160 * K, by = Y(top + 160), ar = img.width / img.height; let w = bw, h = bh; if (ar > bw / bh) w = bh * ar; else h = bw / ar;
    page.pushOperators(L.pushGraphicsState(), L.rectangle(bx, by, bw, bh), L.clip(), L.endPath());
    page.drawImage(img, { x: bx - (w - bw) / 2, y: by - (h - bh) / 2, width: w, height: h });
    page.pushOperators(L.popGraphicsState());
    for (const o of ops) { const c = o.color.match(/\w\w/g).map(h => parseInt(h, 16) / 255), col = L.rgb(c[0], c[1], c[2]);
      for (const [dx, d] of advances(o.str, o.size, o.wt, o.ls).glyphs) if (d) page.drawSvgPath(d, { x: (o.x + dx) * K, y: Y(o.base), scale: o.size * K / 1000, color: col, borderWidth: 0 }); }
    return pdf.save();
  }
  window.VT = { BASE, M, V, $, el, ICON, LOCK, CHECK, ARROW, SHORT, getLang, keepLang, langBar, row, ticked, LANGS, NAME, TXT, fileName, mb, dlBtn, saveUrl, saveBytes, deliver, glyphs, tw, unsupported, layout, drawPreview, bytesOf, buildPdf };
})();
