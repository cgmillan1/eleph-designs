/* Eleph Crew: quick actions and "Tell me what you need" for Oscar (adapted from the Sonec quick.js template).
   - 6 big buttons on the home screen. The ones that need a project ask "Which project?" (last used first,
     skipped when there is only one) and go straight to the right tab, with the exact control highlighted.
   - Microphone: the phone's own speech recognition (free, the voice never leaves the browser) turns a phrase
     into a destination using English and Spanish keywords plus client names and cities.
     There is always a text box as a fallback (on iPhone the keyboard microphone always works).
   Talks to app.js through window.ElephApp. */
(function () {
  const TX = {
    en: { title: 'What do you need to do?', mic: 'Tell me what you need', leads: 'Answer a request', photos: 'See photos and progress', msgs: 'Message the crew', quote: 'Make or send a quote', pay: 'Pay a sub', newp: 'New project',
      which: 'Which project?', listen: 'Listening...', say: 'For example: "send the Morales quote" or "pay Luis"', type: 'Or type it here', go: 'Go', no: 'I did not get that. Is it one of these?', noMic: 'This phone does not allow the microphone here. Type it, or tap the microphone on your keyboard.', micOff: 'Allow the microphone for this site in your phone settings, or type it here.', cancel: 'Cancel', last: 'Last used' },
    es: { title: '¿Qué vas a hacer?', mic: 'Dime qué quieres hacer', leads: 'Contestar una solicitud', photos: 'Ver fotos y avance', msgs: 'Mandar mensaje al equipo', quote: 'Hacer o mandar cotización', pay: 'Pagarle a un sub', newp: 'Nuevo proyecto',
      which: '¿De qué proyecto?', listen: 'Te escucho...', say: 'Por ejemplo: "manda la cotización de Morales" o "pagarle a Luis"', type: 'O escríbelo aquí', go: 'Ir', no: 'No te entendí. ¿Es alguno de estos?', noMic: 'Este teléfono no deja usar el micrófono aquí. Escríbelo o toca el micrófono del teclado.', micOff: 'Permite el micrófono para este sitio en los ajustes del teléfono, o escríbelo aquí.', cancel: 'Cancelar', last: 'Último usado' }
  };
  const I = {
    leads: '<path d="M4 4h16v12H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    photos: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    msgs: '<path d="M4 12l16-8-6 16-2-7z"/>',
    quote: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M14 3v5h5"/>',
    pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    newp: '<path d="M12 5v14M5 12h14"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'
  };
  /* where each action goes; tab = project tab, sel = what gets highlighted on arrival */
  const A = {
    leads: { v: 'leads', sel: '[data-conv]', w: ['solicitud', 'solicitudes', 'pedido', 'pedidos', 'prospecto', 'cliente nuevo', 'clientes nuevos', 'request', 'requests', 'lead', 'leads', 'new client'] },
    photos: { tab: 'photos', sel: '[data-upl]', w: ['foto', 'fotos', 'avance', 'progreso', 'imagen', 'photo', 'photos', 'picture', 'progress', 'update'] },
    msgs: { v: 'inbox', sel: '.comp input[name=t], .comp textarea', w: ['mensaje', 'mensajes', 'chat', 'escrib', 'avisa', 'message', 'messages', 'text', 'tell'] },
    quote: { tab: 'quote', sel: '[data-qsend]', w: ['cotiz', 'presupuesto', 'precio', 'estimado', 'quote', 'estimate', 'price', 'bid'] },
    pay: { v: 'pay', sel: '[data-paid]', w: ['pagar', 'pagarle', 'pago', 'pagos', 'debo', 'pay', 'payment', 'owe'] },
    newp: { fn: 'newp', w: ['nuevo proyecto', 'crear', 'proyecto nuevo', 'new project', 'create', 'new job'] },
    money: { v: 'profit', w: ['ganancia', 'ganancias', 'impuesto', 'impuestos', 'dinero', 'profit', 'tax', 'taxes', 'money'] },
    report: { v: 'report', w: ['reporte', 'semana', 'semanal', 'report', 'weekly', 'week'] },
    crew: { v: 'crew', w: ['subcontratista', 'subcontratistas', 'equipo', 'crew', 'subcontractor', 'subcontractors'] },
    steps: { tab: 'sum', sel: '.check:not(.done) input', w: ['paso', 'pasos', 'terminad', 'listo', 'step', 'steps', 'done', 'finish'] },
    client: { tab: 'client', sel: '', w: ['link del cliente', 'pagina del cliente', 'client link', 'client page'] }
  };
  const TILES = ['leads', 'photos', 'msgs', 'quote', 'pay', 'newp'];
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const app = () => window.ElephApp;
  const tx = () => TX[app() ? app().lang() : 'en'];
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
  let lastP = null; try { lastP = +localStorage.getItem('eleph-lastp') || null } catch (e) {}

  function html() {
    const t = tx();
    return `<section class="qa" aria-label="${esc(t.title)}"><h2>${esc(t.title)}</h2>
      <div class="qgrid">${TILES.map(k => `<button class="qtile" data-qa="${k}">${svg(k)}<span>${esc(t[k])}</span></button>`).join('')}</div>
      <button class="qmic" data-qmic>${svg('mic')}<span>${esc(t.mic)}</span></button></section>`;
  }

  /* bottom sheet */
  let sheet = null;
  function open(inner) {
    close();
    sheet = document.createElement('div'); sheet.className = 'qsheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML = `<div class="qbox">${inner}</div>`;
    sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-qx]')) close() });
    document.body.appendChild(sheet);
    const f = sheet.querySelector('input,button'); f && f.focus({ preventScroll: true });
  }
  function close() { if (rec) { try { rec.abort() } catch (e) {} rec = null } if (sheet) { sheet.remove(); sheet = null } }
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) close() });

  function projects() { const js = app().jobs().filter(j => j.st !== 'done'); return js.sort((a, b) => (b.id === lastP) - (a.id === lastP)) }
  function pick(k) {
    const js = projects(), t = tx(), a = app();
    if (js.length === 1) return arrive(k, js[0].id);
    open(`<h3>${esc(t.which)}</h3><div class="qlist">${js.map((j, i) => `<button data-qp="${j.id}" data-qk="${k}"><img src="${a.img(j)}" alt=""><span><b>${esc(j.cl)}, ${esc(j.city)}</b><br><span class="small mute">${esc(j.w[a.li()])}</span></span>${i === 0 && j.id === lastP ? `<span class="chip wood">${esc(t.last)}</span>` : ''}</button>`).join('')}</div><button class="btn g qcancel" data-qx>${esc(t.cancel)}</button>`);
  }
  function highlight(sel) {
    if (!sel) return;
    setTimeout(() => {
      const el = document.querySelector(sel); if (!el) return;
      const box = el.closest('label') || el;
      box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      box.classList.remove('qhl'); void box.offsetWidth; box.classList.add('qhl');
      if (el.matches('input:not([type=file]):not([type=checkbox]),textarea')) el.focus({ preventScroll: true });
    }, 120);
  }
  function arrive(k, id) {
    close(); const a = A[k], ap = app();
    if (id) { lastP = +id; try { localStorage.setItem('eleph-lastp', id) } catch (e) {} ap.openP(id, a.tab || 'sum') }
    else if (a.fn === 'newp') { ap.openNew(); return }
    else ap.go(a.v);
    highlight(a.sel);
  }
  function act(k) { const a = A[k]; if (a.tab) pick(k); else arrive(k) }

  /* read the phrase: action = the keyword that shows up first; project = client name or city mentioned */
  function parse(text) {
    const n = ' ' + norm(text) + ' ';
    let best = null;
    for (const [k, a] of Object.entries(A)) for (const w of a.w) { const i = n.indexOf(' ' + norm(w)); if (i >= 0 && (!best || i < best.i)) best = { k, i } }
    let proj = null, ps = 0;
    for (const j of app().jobs()) {
      const toks = norm([j.cl, j.city].join(' ')).split(' ').filter(x => x.length >= 4);
      const sc = toks.filter(x => n.includes(' ' + x)).length; if (sc > ps) { ps = sc; proj = j }
    }
    return { k: best && best.k, proj };
  }
  function run(text) {
    const { k, proj } = parse(text);
    if (k && A[k].tab && proj) return arrive(k, proj.id);
    if (k) return act(k);
    if (proj) return arrive('steps', proj.id);
    const t = tx();
    open(`<h3>${esc(t.no)}</h3><div class="qgrid">${['leads', 'photos', 'quote', 'pay'].map(x => `<button class="qtile" data-qa="${x}">${svg(x)}<span>${esc(t[x])}</span></button>`).join('')}</div>${box(text)}`);
  }
  const box = v => { const t = tx(); return `<form class="qform" data-qform><label><span class="small mute">${esc(t.type)}</span><input type="text" name="q" value="${esc(v || '')}" autocomplete="off" enterkeyhint="go"></label><button class="btn">${esc(t.go)}</button></form><button class="btn g qcancel" data-qx>${esc(t.cancel)}</button>` };

  let rec = null;
  function mic() {
    const t = tx(), SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    open(`<div class="qlisten"><span class="qwave" aria-hidden="true">${svg('mic')}</span><h3 id="qst">${esc(SR ? t.listen : t.noMic)}</h3><p class="small mute">${esc(t.say)}</p></div>${box('')}`);
    if (!SR) return;
    try {
      rec = new SR(); rec.lang = app().lang() === 'es' ? 'es-MX' : 'en-US'; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = e => { const r = e.results[e.results.length - 1], txt = r[0].transcript; const inp = sheet && sheet.querySelector('[name=q]'); if (inp) inp.value = txt; if (r.isFinal) { rec = null; run(txt) } };
      rec.onerror = e => { const st = sheet && sheet.querySelector('#qst'); if (st) st.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? t.micOff : t.noMic; sheet && sheet.querySelector('.qwave')?.classList.add('off') };
      rec.onend = () => { sheet && sheet.querySelector('.qwave')?.classList.add('off') };
      rec.start();
    } catch (e) { const st = sheet && sheet.querySelector('#qst'); if (st) st.textContent = t.noMic }
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-qa],[data-qmic],[data-qp]'); if (!b) return;
    e.stopPropagation();
    if (b.dataset.qp) return arrive(b.dataset.qk, +b.dataset.qp);
    if (b.dataset.qa) return act(b.dataset.qa);
    mic();
  }, true);
  document.addEventListener('submit', e => { const f = e.target.closest('[data-qform]'); if (!f) return; e.preventDefault(); e.stopPropagation(); const v = f.q.value.trim(); if (v) run(v) }, true);

  window.ElephQuick = { html, run, close };
})();
