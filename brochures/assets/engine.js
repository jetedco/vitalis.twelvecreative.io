'use strict';
/* Shared by the Discovery Materials page, the build-your-own page and the team page: names, wording, the last-page engine and saving files. */
(function () {
  const BASE = window.VT_BASE || '', M = window.VT_M, V = '?v=' + M.v;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'text') e.textContent = v; else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); } kids.flat().forEach(k => k && e.append(k)); return e; };
  const SV = (d, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = SV('<circle cx="12" cy="12" r="9.6"/><path d="M12 7.4v8.4M8.4 12.4 12 16l3.6-3.6"/>');                      // download
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.4" fill="currentColor"/><path d="M7.4 12.4l3.1 3.1 6.1-6.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ARROW = SV('<path d="M9 5.5 15.5 12 9 18.5"/>', 2.2);                                                                // chevron
  const LOCK = SV('<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4"/><path d="M8.4 10.5V8a3.6 3.6 0 0 1 7.2 0v2.5"/>');
  const GROUP = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#E5E5EA"/><g fill="#8E8E93"><circle cx="20" cy="15.5" r="5"/><path d="M10.5 30c0-5 4.3-8 9.5-8s9.5 3 9.5 8z"/><circle cx="9.6" cy="17.5" r="3.4"/><path d="M3.4 28.5c0-3.6 2.7-6 6.2-6 .9 0 1.8.2 2.5.5-2 1.600-3.200 3.600-3.400 5.500z"/><circle cx="30.4" cy="17.5" r="3.4"/><path d="M36.600 28.500c0-3.600-2.700-6-6.200-6-.9 0-1.800.2-2.500.5 2 1.600 3.200 3.600 3.400 5.500z"/></g></svg>';
  const SHARE = SV('<path d="M12 3.5v11M8 7.300l4-4 4 4"/><path d="M8 10.500H6.800A1.800 1.800 0 0 0 5 12.300v6.400a1.800 1.800 0 0 0 1.800 1.800h10.400a1.800 1.800 0 0 0 1.800-1.800v-6.400a1.800 1.800 0 0 0-1.800-1.800H16"/>', 1.9);
  const TICK = SV('<path d="M5 12.6l4.6 4.6L19 7.4"/>', 2.4);
  const SHORT = { en: 'English', es: 'Español', pt: 'Português', ru: 'Русский' };   // what the language buttons say
  // Everything the pages say, in the language of the chosen tab.
  const UI = {
    en: { brochures: 'Brochures', plans: 'Floor Plans', pro: 'Real estate professionals', primary: 'Primary Brochure', fifth: 'The Fifth Floor Brochure', flyer: 'One-Page Flyer', presentation: 'Presentation',
      ground: 'Ground Floor Plan', pfifth: 'Fifth Floor Plan', psixth: 'Sixth Floor Plan', l5: '5th Floor Proposed Layout', l6: '6th Floor Proposed Layout', team: 'In-house team', build: 'Build your own brochure',
      photo: 'Photo', choose: 'Choose photo', change: 'Change photo', name: 'Full name', role: 'Title (optional)', cell: 'Cell number', email: 'Email', heading: 'Heading above your name', go: 'Build my brochure',
      nope: 'This is not a photo, or it’s too heavy.', size: 'This one is {n} MB.', pick: 'Choose a JPG or PNG under 25 MB.', keep: 'Your current photo is still in place.', smaller: 'Choose a smaller JPG or PNG.', opening: 'Opening…',
      small: 'Small photo. A larger one will print sharper.', drag: 'Drag to reposition.', addphoto: 'Add your photo first.', ename: 'Enter your full name.', ecell: 'Enter your cell number.', eemail: 'Enter your email address.',
      ehead: 'Choose the heading that goes above your name.', echars: 'These characters cannot be printed: {c}', building: 'Building…', ready: 'Ready.', fail: 'Could not build it. Check your connection.', again: 'Download again', share: 'Share or save it',
      pw: 'Password', open: 'Open', send: 'Send or save', cancel: 'Cancel', enterpw: 'Enter the password.', checking: 'Checking…', wrong: 'Wrong password.', noload: 'Could not load. Check your connection.', member: 'Team member', allteam: 'Whole team', teamfile: 'Sales Team', sixgrp: '6% section', sixfile: '6 Percent', pickmember: 'Choose a team member.', preparing: 'Preparing…', failprep: 'Could not prepare it. Check your connection.' },
    es: { brochures: 'Folletos', plans: 'Planos', pro: 'Profesionales inmobiliarios', primary: 'Folleto Principal', fifth: 'Folleto del Quinto Piso', flyer: 'Volante de una página', presentation: 'Presentación',
      ground: 'Plano de Planta Baja', pfifth: 'Plano del Quinto Piso', psixth: 'Plano del Sexto Piso', l5: 'Distribución Propuesta · 5.º Piso', l6: 'Distribución Propuesta · 6.º Piso', team: 'Equipo interno', build: 'Cree su propio folleto',
      photo: 'Foto', choose: 'Elegir foto', change: 'Cambiar foto', name: 'Nombre completo', role: 'Cargo (opcional)', cell: 'Celular', email: 'Correo electrónico', heading: 'Encabezado sobre su nombre', go: 'Crear mi folleto',
      nope: 'Esto no es una foto o pesa demasiado.', size: 'Esta pesa {n} MB.', pick: 'Elija un JPG o PNG de menos de 25 MB.', keep: 'Su foto actual sigue en su lugar.', smaller: 'Elija un JPG o PNG más pequeño.', opening: 'Abriendo…',
      small: 'Foto pequeña. Una más grande se imprimirá más nítida.', drag: 'Arrastre para reubicarla.', addphoto: 'Primero agregue su foto.', ename: 'Escriba su nombre completo.', ecell: 'Escriba su número de celular.', eemail: 'Escriba su correo electrónico.',
      ehead: 'Elija el encabezado que va sobre su nombre.', echars: 'Estos caracteres no se pueden imprimir: {c}', building: 'Creando…', ready: 'Listo.', fail: 'No se pudo crear. Revise su conexión.', again: 'Descargar de nuevo', share: 'Compartir o guardar',
      pw: 'Contraseña', open: 'Abrir', send: 'Enviar o guardar', cancel: 'Cancelar', enterpw: 'Escriba la contraseña.', checking: 'Verificando…', wrong: 'Contraseña incorrecta.', noload: 'No se pudo cargar. Revise su conexión.', member: 'Miembro del equipo', allteam: 'Todo el equipo', teamfile: 'Equipo de ventas', sixgrp: 'Sección 6%', sixfile: '6 por ciento', pickmember: 'Elija un miembro del equipo.', preparing: 'Preparando…', failprep: 'No se pudo preparar. Revise su conexión.' },
    pt: { brochures: 'Folhetos', plans: 'Plantas', pro: 'Profissionais imobiliários', primary: 'Folheto Principal', fifth: 'Folheto do Quinto Andar', flyer: 'Panfleto de uma página', presentation: 'Apresentação',
      ground: 'Planta do Térreo', pfifth: 'Planta do Quinto Andar', psixth: 'Planta do Sexto Andar', l5: 'Layout Proposto · 5º Andar', l6: 'Layout Proposto · 6º Andar', team: 'Equipe interna', build: 'Crie seu próprio folheto',
      photo: 'Foto', choose: 'Escolher foto', change: 'Trocar foto', name: 'Nome completo', role: 'Cargo (opcional)', cell: 'Celular', email: 'E-mail', heading: 'Título acima do seu nome', go: 'Criar meu folheto',
      nope: 'Isto não é uma foto ou o arquivo é pesado demais.', size: 'Este tem {n} MB.', pick: 'Escolha um JPG ou PNG com menos de 25 MB.', keep: 'Sua foto atual continua no lugar.', smaller: 'Escolha um JPG ou PNG menor.', opening: 'Abrindo…',
      small: 'Foto pequena. Uma maior ficará mais nítida na impressão.', drag: 'Arraste para reposicionar.', addphoto: 'Adicione sua foto primeiro.', ename: 'Digite seu nome completo.', ecell: 'Digite seu número de celular.', eemail: 'Digite seu e-mail.',
      ehead: 'Escolha o título que vai acima do seu nome.', echars: 'Estes caracteres não podem ser impressos: {c}', building: 'Criando…', ready: 'Pronto.', fail: 'Não foi possível criar. Verifique sua conexão.', again: 'Baixar novamente', share: 'Compartilhar ou salvar',
      pw: 'Senha', open: 'Abrir', send: 'Enviar ou salvar', cancel: 'Cancelar', enterpw: 'Digite a senha.', checking: 'Verificando…', wrong: 'Senha incorreta.', noload: 'Não foi possível carregar. Verifique sua conexão.', member: 'Membro da equipe', allteam: 'Toda a equipe', teamfile: 'Equipe de vendas', sixgrp: 'Seção 6%', sixfile: '6 por cento', pickmember: 'Escolha um membro da equipe.', preparing: 'Preparando…', failprep: 'Não foi possível preparar. Verifique sua conexão.' },
    ru: { brochures: 'Брошюры', plans: 'Планы этажей', pro: 'Специалистам по недвижимости', primary: 'Основная брошюра', fifth: 'Брошюра пятого этажа', flyer: 'Одностраничный флаер', presentation: 'Презентация',
      ground: 'План первого этажа', pfifth: 'План пятого этажа', psixth: 'План шестого этажа', l5: 'Предлагаемая планировка · 5-й этаж', l6: 'Предлагаемая планировка · 6-й этаж', team: 'Наша команда', build: 'Создать свою брошюру',
      photo: 'Фото', choose: 'Выбрать фото', change: 'Заменить фото', name: 'Имя и фамилия', role: 'Должность (необязательно)', cell: 'Мобильный телефон', email: 'Эл. почта', heading: 'Заголовок над вашим именем', go: 'Создать брошюру',
      nope: 'Это не фото, или файл слишком большой.', size: 'Размер этого файла — {n} МБ.', pick: 'Выберите JPG или PNG до 25 МБ.', keep: 'Текущее фото осталось на месте.', smaller: 'Выберите JPG или PNG поменьше.', opening: 'Открываем…',
      small: 'Фото маленькое. Более крупное будет чётче при печати.', drag: 'Перетащите, чтобы изменить положение.', addphoto: 'Сначала добавьте фото.', ename: 'Введите имя и фамилию.', ecell: 'Введите номер мобильного телефона.', eemail: 'Введите адрес эл. почты.',
      ehead: 'Выберите заголовок над вашим именем.', echars: 'Эти символы нельзя напечатать: {c}', building: 'Создаём…', ready: 'Готово.', fail: 'Не удалось создать. Проверьте подключение.', again: 'Скачать ещё раз', share: 'Поделиться или сохранить',
      pw: 'Пароль', open: 'Открыть', send: 'Отправить или сохранить', cancel: 'Отмена', enterpw: 'Введите пароль.', checking: 'Проверяем…', wrong: 'Неверный пароль.', noload: 'Не удалось загрузить. Проверьте подключение.', member: 'Сотрудник', allteam: 'Вся команда', teamfile: 'Отдел продаж', sixgrp: 'Раздел 6%', sixfile: '6 процентов', pickmember: 'Выберите сотрудника.', preparing: 'Готовим…', failprep: 'Не удалось подготовить. Проверьте подключение.' }
  };
  // "Presentation (36 pages)": the page count comes from the file itself, worded for each language.
  const pagesWord = (L, n) => L === 'en' ? (n === 1 ? 'page' : 'pages') : L === 'es' || L === 'pt' ? (n === 1 ? 'página' : 'páginas') : (n % 10 === 1 && n % 100 !== 11 ? 'страница' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'страницы' : 'страниц');
  const presLabel = (L, more = 0) => { const n = M.pages[`files/${L}/presentation.pdf`] + more; return `${UI[L].presentation} (${n} ${pagesWord(L, n)})`; };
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
  function langBar(box, cur, pick) { document.documentElement.lang = cur; box.textContent = ''; for (const k of Object.keys(LANGS)) box.append(el('button', { type: 'button', className: 'lang', lang: k, 'aria-pressed': String(k === cur), text: SHORT[k], onclick: () => pick(k) })); }
  function row(label, icon, attrs) { const e = el(attrs.href ? 'a' : 'button', Object.assign({ className: 'row' }, attrs.href ? {} : { type: 'button' }, attrs), el('span', { text: label })), i = el('i'); i.innerHTML = icon; e.append(i); return e; }
  function ticked(r) { const i = r.querySelector('i'), was = i.innerHTML; if (r.classList.contains('done')) return; i.innerHTML = CHECK; r.classList.add('done'); setTimeout(() => { i.innerHTML = was; r.classList.remove('done'); }, 2600); }

  /* ---------- Saving files ---------- */
  function saveUrl(url, name) { const a = el('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); }
  function saveBytes(bytes, name) { const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); saveUrl(url, name); setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000); return url; }

  // After a brochure is built: start the download, leave a way to get it again, and on phones offer the share sheet (Save to Files, WhatsApp, Messages).
  /* On a phone a PDF link only opens a viewer tab, so there the file goes to the phone's own share sheet instead:
     Save to Files, Messages, WhatsApp, Mail, AirDrop. A small sheet shows progress and holds the buttons. */
  const SHEET = (() => { try { return matchMedia('(pointer: coarse)').matches && !!navigator.share && !!navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.pdf', { type: 'application/pdf' })] }); } catch (e) { return false; } })();
  const MIME = { pdf: 'application/pdf', png: 'image/png' };
  let lastFile = null;                            // the most recent download, so a second tap is instant
  async function fetchFile(url, name, onp) {
    if (lastFile && lastFile.url === url) return lastFile.file;
    const r = await fetch(url); if (!r.ok) throw new Error('Could not load ' + url);
    const type = MIME[name.split('.').pop()] || 'application/octet-stream', total = +r.headers.get('content-length') || 0; let file;
    if (r.body && total) { const rd = r.body.getReader(), parts = []; let got = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onp(Math.min(.99, got / total)); } file = new File(parts, name, { type }); }
    else file = new File([await r.blob()], name, { type });
    lastFile = { url, file }; return file;
  }
  function sheet({ title, lang, file, href, done }) {   // file: a File, or a function (progress) => Promise<File>; href: where "Open" goes
    const t = UI[lang] || UI.en, status = el('p', { className: 'sheet-s', role: 'status', text: t.preparing }), send = el('button', { type: 'button', className: 'b full', disabled: true }), open = el('a', { className: 'b full tinted', target: '_blank', rel: 'noopener', text: t.open });
    send.innerHTML = SHARE; send.append(t.send); if (href) open.href = href; else open.hidden = true;
    const box = el('div', { className: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, el('div', { className: 'sheet-grab' }), el('h2', { className: 'sheet-t', text: title }), status, send, open, el('button', { type: 'button', className: 'b full plain', text: t.cancel, onclick: () => close() }));
    const bg = el('div', { className: 'sheet-bg', onclick: e => { if (e.target === bg) close(); } }, box), back = document.activeElement, onKey = e => { if (e.key === 'Escape') close(); };
    function close() { bg.remove(); document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('sheet-open'); if (back && back.focus) back.focus(); }
    document.addEventListener('keydown', onKey); document.documentElement.classList.add('sheet-open'); document.body.append(bg); requestAnimationFrame(() => bg.classList.add('in'));
    const share = f => navigator.share({ files: [f] }).then(() => { close(); if (done) done(); return true; }, e => { if (e && e.name !== 'AbortError') status.textContent = ''; return false; });
    (async () => {
      let f; try { f = typeof file === 'function' ? await file(p => { status.textContent = `${t.preparing} ${Math.round(p * 100)}%`; }) : file; } catch (e) { status.className = 'sheet-s err'; status.textContent = t.noload; return; }
      if (!document.body.contains(bg)) return;
      if (!href) { open.href = URL.createObjectURL(f); open.hidden = false; }
      status.textContent = ''; send.disabled = false; send.onclick = () => share(f); send.focus();
      if (navigator.userActivation && navigator.userActivation.isActive) share(f);      // the tap is still fresh: go straight to the phone's share sheet
    })();
  }
  // After a brochure is built. Phones: the share sheet. Computers: the download starts, with a way to get it again.
  function deliver(statusEl, bytes, name, msg, lang) { const t = UI[lang] || UI.en, file = new File([bytes], name, { type: 'application/pdf' });
    statusEl.className = 'status'; statusEl.textContent = msg + ' ';
    if (SHEET) { const again = () => sheet({ title: name.replace(/\.pdf$/, ''), lang, file }); statusEl.append(el('button', { type: 'button', className: 'linkbtn', text: t.send, onclick: again })); again(); return; }
    const url = saveBytes(bytes, name); statusEl.append(el('a', { href: url, download: name, text: t.again }));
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
  // The presentation takes the same advisor block, smaller, at the bottom left of its last slide, level with the navy contact box.
  const PLACE = { presentation: { x: 64, y: { en: 606, es: 617, pt: 606, ru: 606 }, s: .8625, tpl: lang => `files/${lang}/presentation.pdf` } };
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
    let photo = { x: 590, y: top, w: 134, h: 160 }; const P = PLACE[kind];
    if (P) { const py = P.y[lang]; for (const o of ops) { o.x = P.x + (o.x - 590) * P.s; o.base = py + (o.base - top) * P.s; o.size *= P.s; o.ls *= P.s; } photo = { x: P.x, y: py, w: 134 * P.s, h: 160 * P.s }; }
    return { top, ops, photo };
  }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function drawPreview(svg, kind, lang, p, photoUrl) {
    const { top, ops } = layout(kind, lang, p); const s = (n, a) => { const e = document.createElementNS(SVGNS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    svg.textContent = '';
    svg.append(s('image', { href: `${BASE}assets/last/${lang}-${kind}.jpg${V}`, x: 0, y: 0, width: 1056, height: 816 }));
    if (photoUrl) svg.append(s('image', { href: photoUrl, x: 590, y: top, width: 134, height: 160, preserveAspectRatio: 'xMidYMid slice' }));
    else { svg.append(s('rect', { x: 590.5, y: top + .5, width: 133, height: 159, fill: '#EFE9DC', stroke: '#C9BFA9', 'stroke-dasharray': '4 4' })); const tx = s('text', { x: 657, y: top + 84, 'text-anchor': 'middle', 'font-size': 11, 'font-family': '-apple-system, system-ui, Helvetica, Arial, sans-serif', fill: '#8A8C92' }); tx.textContent = UI[lang].photo; svg.append(tx); }
    for (const o of ops) for (const [dx, d] of advances(o.str, o.size, o.wt, o.ls).glyphs) if (d) svg.append(s('path', { d, fill: o.color, transform: `translate(${(o.x + dx).toFixed(2)} ${o.base}) scale(${o.size / 1000})` }));
  }
  const cache = new Map();
  async function bytesOf(rel) { if (!cache.has(rel)) { const r = await fetch(BASE + rel + V); if (!r.ok) throw new Error('Could not load ' + rel); cache.set(rel, new Uint8Array(await r.arrayBuffer())); } return cache.get(rel); }
  let libP; const pdfLib = () => libP || (libP = new Promise((res, rej) => { const s = el('script', { src: BASE + 'assets/pdf-lib.min.js' }); s.onload = () => res(window.PDFLib); s.onerror = () => rej(new Error('Could not load the PDF tools')); document.head.append(s); }));
  // The whole team on one page. Brochures: four rows under the heading. Presentation: a two-by-two block at the bottom left of the last slide.
  function teamLayout(kind, lang, people) {
    const t = TXT[lang], ops = [], photos = [], P = PLACE[kind];
    const T = (x, base, size, wt, ls, color, str) => { if (str) ops.push({ x, base, size, wt, ls, color, str }); };
    const fit = (str, size, wt, ls, max, min) => { while (tw(str, size, wt, ls * size) > max && size > min) size -= .25; return size; };
    const labW = sz => Math.max(tw(t.cell, sz, 600, sz * .21), tw(t.email, sz, 600, sz * .21)), numW = Math.max(...people.map(p => tw(p.cell, 11.5, 400, 0)));   // so labels and values line up down the page
    people.forEach((p, i) => {
      const name = (p.lines || []).join(' ');
      if (P) {                                      // presentation: two columns of two
        const x = P.x + (i % 2) * 290, y = P.y[lang] + 6 + Math.floor(i / 2) * 70, tx = x + 58, W = 222; photos.push({ x, y, w: 46, h: 55 });
        const ns = fit(name, 11.5, 500, .04, W, 8); T(tx, y + 10, ns, 500, .04 * ns, C.navy, name);
        T(tx, y + 23, fit(p.role, 8.5, 400, 0, W, 6.5), 400, 0, C.role, p.role);
        const vx = labW(6.8) + 8; for (const [lab, val, by] of [[t.cell, p.cell, 38.5], [t.email, p.email, 51.5]]) { T(tx, y + by, 6.8, 600, 6.8 * .21, C.brown, lab); T(tx + vx, y + by + .5, fit(val, 9.5, 400, 0, W - vx, 7), 400, 0, C.body, val); }
      } else {                                      // brochures: one row each
        const top = kind === 'fifth' ? 200 : 190, pitch = kind === 'fifth' ? 66 : 61, x = 590, y = top + i * pitch, tx = x + 62, W = 366; photos.push({ x, y, w: 46, h: 55 });
        const ns = fit(name, 13.5, 500, .04, W, 9); T(tx, y + 13, ns, 500, .04 * ns, C.navy, name);
        T(tx, y + 28.5, 10, 400, 0, C.role, p.role);
        const c1 = tx + tw(t.cell, 7.6, 600, 1.6) + 9, c2 = c1 + numW + 18, c3 = c2 + tw(t.email, 7.6, 600, 1.6) + 9;
        T(tx, y + 47, 7.6, 600, 1.6, C.brown, t.cell); T(c1, y + 47.5, 11.5, 400, 0, C.body, p.cell); T(c2, y + 47, 7.6, 600, 1.6, C.brown, t.email); T(c3, y + 47.5, fit(p.email, 11.5, 400, 0, tx + W - c3, 8), 400, 0, C.body, p.email);
      }
    });
    return { ops, photos };
  }
  async function paint(L, pdf, page, ops, photos, jpegs) {
    const K = .75, Y = v => 612 - v * K;
    for (let i = 0; i < photos.length; i++) { const ph = photos[i], img = await pdf.embedJpg(jpegs[i]);
      const bx = ph.x * K, bw = ph.w * K, bh = ph.h * K, by = Y(ph.y + ph.h), ar = img.width / img.height; let w = bw, h = bh; if (ar > bw / bh) w = bh * ar; else h = bw / ar;
      page.pushOperators(L.pushGraphicsState(), L.rectangle(bx, by, bw, bh), L.clip(), L.endPath());
      page.drawImage(img, { x: bx - (w - bw) / 2, y: by - (h - bh) / 2, width: w, height: h });
      page.pushOperators(L.popGraphicsState()); }
    for (const o of ops) { const c = o.color.match(/\w\w/g).map(h => parseInt(h, 16) / 255), col = L.rgb(c[0], c[1], c[2]);
      for (const [dx, d] of advances(o.str, o.size, o.wt, o.ls).glyphs) if (d) page.drawSvgPath(d, { x: (o.x + dx) * K, y: Y(o.base), scale: o.size * K / 1000, color: col, borderWidth: 0 }); }
  }
  async function openTpl(kind, lang) {
    const P = PLACE[kind], rel = P ? P.tpl(lang) : `tpl/${lang}/${kind}.pdf`, [L, tpl] = await Promise.all([pdfLib(), bytesOf(rel), glyphs()]); if (P) cache.delete(rel);   // the presentation is large: don't keep a copy in memory
    return [L, await L.PDFDocument.load(tpl, { updateMetadata: false })];
  }
  // extra: a one-page PDF to slip in as the second-to-last page (the 6% broker commission page)
  async function slip(L, pdf, extra) { if (!extra) return; const [pg] = await pdf.copyPages(await L.PDFDocument.load(extra), [0]); pdf.insertPage(pdf.getPageCount() - 1, pg); }
  async function buildPdf(kind, lang, p, jpeg, extra) {
    const [L, pdf] = await openTpl(kind, lang), pages = pdf.getPages(), { ops, photo } = layout(kind, lang, p);
    await paint(L, pdf, pages[pages.length - 1], ops, [photo], [jpeg]); await slip(L, pdf, extra); return pdf.save();
  }
  async function buildTeamPdf(kind, lang, people, jpegs, extra) {
    const [L, pdf] = await openTpl(kind, lang);
    if (!PLACE[kind]) {                             // brochures: the last page is swapped for the one laid out for four people
      const n = pdf.getPageCount(), old = pdf.getPage(n - 1), xo = pg => { const r = pg.node.Resources(), d = r && r.lookupMaybe(L.PDFName.of('XObject'), L.PDFDict); return d ? d.entries().map(e => e[1]).filter(v => v instanceof L.PDFRef) : []; };
      const kept = new Set(pdf.getPages().slice(0, -1).flatMap(xo).map(String)), dead = xo(old).filter(r => !kept.has(String(r))), c = old.node.get(L.PDFName.of('Contents'));
      if (c instanceof L.PDFRef) dead.push(c); else if (c instanceof L.PDFArray) c.asArray().forEach(r => r instanceof L.PDFRef && dead.push(r));
      const [page] = await pdf.copyPages(await L.PDFDocument.load(await bytesOf(`tpl/${lang}/team/${kind}.pdf`)), [0]);
      pdf.removePage(n - 1); dead.forEach(r => pdf.context.delete(r)); pdf.addPage(page);      // the old last page's own pictures go too, so the file does not grow
    }
    const pages = pdf.getPages(), { ops, photos } = teamLayout(kind, lang, people);
    await paint(L, pdf, pages[pages.length - 1], ops, photos, jpegs); await slip(L, pdf, extra); return pdf.save();
  }
  window.VT = { BASE, M, V, presLabel, $, el, ICON, LOCK, CHECK, ARROW, TICK, SHORT, UI, getLang, keepLang, langBar, row, ticked, LANGS, NAME, TXT, fileName, mb, dlBtn, saveUrl, saveBytes, deliver, glyphs, tw, unsupported, layout, drawPreview, bytesOf, buildPdf, buildTeamPdf, GROUP, SHEET, sheet, fetchFile };
})();
