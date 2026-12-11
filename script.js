'use strict';
/* Libros Tec - script.js */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ===== Datos de los libros ===== */
  const books = [
    { id: 'nueva-nacion', cat: 'novela', tag: 'Novela', title: 'Nueva Nación VI: Crónica de un gobierno improbable', img: 'img/nn-portada.jpg',
      short: 'Ficción política con tintes filosóficos y distópicos sobre la fundación de una nación desde cero.',
      desc: 'Una nueva tierra ha nacido en el Pacífico, lejos del ruido del mundo, pero destinada a enfrentarlo. Einar Hans descubre una isla surgida en aguas internacionales y decide fundar una nación con ética, tecnología y justicia real.',
      list: ['Geopolítica y derecho internacional en clave narrativa', 'Drama moral y dilemas de gobierno', 'Una mirada crítica sobre el poder y el bien común'],
      buy: [['Amazon', [['Kindle', 'https://www.amazon.com/dp/B0FL3D8GXQ'], ['Pasta blanda', 'https://www.amazon.com/dp/B0FLK5GX9Q'], ['Pasta dura', 'https://www.amazon.com/dp/B0FLK5GX9Q']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/W101721432R']]]] },
    { id: 'software', cat: 'manual', tag: 'Manual', title: 'Manual Integral de Ingeniería de Software', img: 'img/software.png',
      short: 'Fundamentos, metodologías, arquitectura, pruebas y ciclo de vida del software.',
      desc: 'Una guía completa para comprender cómo se planifica, diseña, construye, prueba y mantiene un producto de software con criterios profesionales.',
      list: ['Ciclo de vida y metodologías ágiles', 'Requisitos, diseño y arquitectura', 'Pruebas, calidad y mantenimiento'],
      buy: [['Amazon', [['Comprar en Amazon', 'https://www.amazon.com/dp/B0HBR57DHZ']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/U106923160L']]]] },
    { id: 'frontend', cat: 'manual', tag: 'Manual', title: 'Manual Integral de Ingeniería Frontend', img: 'img/frontend.png',
      short: 'HTML, CSS, JavaScript, accesibilidad, rendimiento y experiencia de usuario.',
      desc: 'Aprende a construir interfaces claras, rápidas y accesibles, desde la estructura semántica hasta la interactividad y el diseño responsive.',
      list: ['HTML semántico y CSS moderno', 'JavaScript y manejo del DOM', 'Accesibilidad, rendimiento y diseño responsive'],
      buy: [['Amazon', [['Comprar en Amazon', 'https://www.amazon.com/dp/B0HBRGTR7P']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/C106922352X']]]] },
    { id: 'backend', cat: 'manual', tag: 'Manual', title: 'Manual Integral de Ingeniería Backend', img: 'img/backend.png',
      short: 'APIs, servidores, bases de datos, seguridad y arquitectura del lado del servidor.',
      desc: 'Comprende cómo funciona la lógica que sostiene una aplicación: servicios, autenticación, persistencia de datos y escalabilidad.',
      list: ['APIs REST y protocolos HTTP', 'Bases de datos y modelado', 'Seguridad, autenticación y escalabilidad'],
      buy: [['Amazon', [['Comprar en Amazon', 'https://www.amazon.com/dp/B0HBRDFPKP']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/N106922884H']]]] },
    { id: 'datos', cat: 'manual', tag: 'Manual', title: 'Manual Integral de Ingeniería de Datos', img: 'img/datos.png',
      short: 'Pipelines, modelado, almacenamiento, calidad y procesamiento de datos.',
      desc: 'Una ruta para diseñar flujos de datos confiables: extracción, transformación, almacenamiento y análisis para la toma de decisiones.',
      list: ['Procesos ETL y pipelines', 'SQL, modelado y almacenes de datos', 'Calidad, gobernanza y analítica'],
      buy: [['Amazon', [['Comprar en Amazon', 'https://www.amazon.com/dp/B0HBRK3QJ1']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/L106923017C']]]] },
    { id: 'marketing', cat: 'manual', tag: 'Manual', title: 'Manual Integral de Marketing Digital Estratégico', img: 'img/marketing.png',
      short: 'Estrategia, embudos, contenido, métricas y crecimiento de marcas en entornos digitales.',
      desc: 'Aprende a planificar y medir estrategias digitales: posicionamiento, canales, embudos de conversión y analítica para crecer con criterio.',
      list: ['Estrategia y propuesta de valor', 'Embudos, contenido y canales', 'Métricas, analítica y optimización'],
      buy: [['Amazon', [['Comprar en Amazon', 'https://www.amazon.com/dp/B0HBRM2F39']]], ['Hotmart', [['Comprar en Hotmart', 'https://go.hotmart.com/S106923070K']]]] }
  ];

  /* ===== Navegación ===== */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu'), toTop = $('#toTop'), progress = $('#progress');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.classList.remove('open'); }));
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const links = $$('.menu a[href^="#"]');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', y > 10);
    toTop.classList.toggle('show', y > 600);
    let cur = null;
    sections.forEach(s => { if (s.offsetTop - 120 <= y) cur = s.id; });
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    const hc = $('#heroCovers');
    if (hc && y < 700 && window.innerWidth > 900) hc.style.transform = 'translateY(' + y * 0.06 + 'px)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== Reveal y contadores ===== */
  function counter(el) {
    const end = +el.dataset.count; let n = 0;
    const t = setInterval(() => { n++; el.textContent = n; if (n >= end) clearInterval(t); }, 180);
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); $$('[data-count]', e.target).forEach(counter); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$('.reveal').forEach(el => io.observe(el));
  } else { $$('.reveal').forEach(el => el.classList.add('in')); $$('[data-count]').forEach(el => el.textContent = el.dataset.count); }

  /* ===== Catálogo ===== */
  const grid = $('#bookGrid'), empty = $('#empty'), search = $('#search');
  let filter = 'todos';
  function renderBooks() {
    const q = search.value.trim().toLowerCase();
    const list = books.filter(b => (filter === 'todos' || b.cat === filter) && (b.title + ' ' + b.short + ' ' + b.desc).toLowerCase().includes(q));
    grid.innerHTML = list.map((b, i) => `
      <article class="book" data-id="${b.id}" tabindex="0" style="animation-delay:${i * 70}ms">
        <div class="cv"><img src="${b.img}" alt="Portada de ${b.title}" loading="lazy"></div>
        <div class="bd"><span class="chip">${b.tag}</span><h3>${b.title}</h3><p>${b.short}</p><span class="more">Ver detalles</span><div class="quick">${b.buy.map(g => `<a href="${g[1][0][1]}" target="_blank" rel="noopener">${g[0]}</a>`).join('')}</div></div>
      </article>`).join('');
    empty.hidden = list.length > 0;
  }
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('#filters .tab').forEach(t => t.classList.remove('active')); b.classList.add('active');
    filter = b.dataset.f; renderBooks();
  });
  search.addEventListener('input', renderBooks);
  grid.addEventListener('click', e => { if (e.target.closest('a')) return; const c = e.target.closest('.book'); if (c) openModal(c.dataset.id); });
  grid.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.target.closest('a')) { const c = e.target.closest('.book'); if (c) openModal(c.dataset.id); } });
  renderBooks();

  /* ===== Modal ===== */
  const modal = $('#modal');
  function openModal(id) {
    const b = books.find(x => x.id === id); if (!b) return;
    $('#mImg').src = b.img; $('#mImg').alt = 'Portada de ' + b.title;
    $('#mTag').textContent = b.tag; $('#mTitle').textContent = b.title; $('#mDesc').textContent = b.desc;
    $('#mList').innerHTML = b.list.map(i => `<li>${i}</li>`).join('');
    $('#mBuy').innerHTML = b.buy.map(g => `<div class="grp">${g[0]}</div>` + g[1].map(l => `<a href="${l[1]}" target="_blank" rel="noopener"><span>${l[0]}</span><span>&#8599;</span></a>`).join('')).join('');
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  $$('[data-open]').forEach(a => a.addEventListener('click', () => setTimeout(() => openModal(a.dataset.open), 500)));

  /* ===== Laboratorio: pestañas ===== */
  $('#labTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('#labTabs .tab').forEach(t => t.classList.remove('active')); b.classList.add('active');
    $$('.panel').forEach(p => p.classList.toggle('active', p.id === b.dataset.p));
  });

  /* ===== Software: ciclo de vida ===== */
  const sdlc = [
    ['Requisitos', 'Se identifica qué necesita el usuario y qué debe hacer el sistema.', 'Entregable: documento de requisitos e historias de usuario.', 'Ejemplo: una tienda en línea necesita carrito, pagos y seguimiento de pedidos.'],
    ['Diseño', 'Se define la arquitectura, los módulos y la interfaz antes de programar.', 'Entregable: diagramas, prototipos y modelo de datos.', 'Ejemplo: separar la tienda en catálogo, pedidos y pagos.'],
    ['Implementación', 'El equipo escribe el código siguiendo el diseño y buenas prácticas.', 'Entregable: código versionado y revisado.', 'Ejemplo: programar el carrito y revisarlo mediante pull requests.'],
    ['Pruebas', 'Se verifica que el sistema funcione y cumpla los requisitos.', 'Entregable: pruebas unitarias, de integración y reporte de errores.', 'Ejemplo: comprobar que el total del carrito se calcula bien con descuentos.'],
    ['Despliegue', 'Se publica la aplicación para que los usuarios puedan usarla.', 'Entregable: versión en producción y plan de reversión.', 'Ejemplo: lanzar la tienda en un servidor con monitoreo activo.'],
    ['Mantenimiento', 'Se corrigen fallos, se mejora y se agregan funciones nuevas.', 'Entregable: parches, mejoras y documentación actualizada.', 'Ejemplo: añadir un nuevo método de pago tras el lanzamiento.']
  ];
  const stepsBox = $('#sdlcSteps');
  stepsBox.innerHTML = sdlc.map((s, i) => `<button class="step" data-i="${i}">${i + 1}. ${s[0]}</button>`).join('');
  function showStep(i) {
    $$('.step', stepsBox).forEach((b, j) => { b.classList.toggle('active', j === i); b.classList.toggle('done', j < i); });
    const s = sdlc[i];
    $('#sdlcDetail').innerHTML = `<h4>${s[0]}</h4><p>${s[1]}</p><p><b>${s[2]}</b></p><p>${s[3]}</p>`;
    $('#sdlcBar').style.width = ((i + 1) / sdlc.length * 100) + '%';
  }
  stepsBox.addEventListener('click', e => { const b = e.target.closest('.step'); if (b) showStep(+b.dataset.i); });
  showStep(0);

  /* ===== Frontend: taller CSS ===== */
  const demo = $('#demoBox'), demoBtn = $('#demoBtn');
  function updCss() {
    const r = $('#inRadius').value, p = $('#inPad').value, h = $('#inHue').value, s = $('#inShadow').value, t = $('#inText').value || 'Boton';
    $('#vRadius').textContent = r; $('#vPad').textContent = p; $('#vHue').textContent = h; $('#vShadow').textContent = s;
    demo.style.borderRadius = r + 'px'; demo.style.padding = p + 'px';
    demo.style.background = `linear-gradient(135deg,hsl(${h},85%,60%),hsl(${(+h + 40) % 360},80%,40%))`;
    demo.style.boxShadow = `0 ${s / 2}px ${s}px rgba(11,42,91,.35)`;
    demoBtn.textContent = t;
    $('#cssCode').textContent = `.tarjeta {\n  border-radius: ${r}px;\n  padding: ${p}px;\n  background: linear-gradient(135deg, hsl(${h}, 85%, 60%), hsl(${(+h + 40) % 360}, 80%, 40%));\n  box-shadow: 0 ${s / 2}px ${s}px rgba(11, 42, 91, .35);\n}`;
  }
  ['inRadius', 'inPad', 'inHue', 'inShadow', 'inText'].forEach(id => $('#' + id).addEventListener('input', updCss));
  $('#copyCss').addEventListener('click', async e => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText($('#cssCode').textContent); btn.textContent = 'Copiado'; }
    catch (_) { btn.textContent = 'Selecciona y copia el codigo'; }
    setTimeout(() => btn.textContent = 'Copiar CSS', 1600);
  });
  updCss();

  /* ===== Backend: simulador de API ===== */
  const db = {
    '/libros': [{ id: 1, titulo: 'Ingeniería de Software' }, { id: 2, titulo: 'Ingeniería Frontend' }, { id: 3, titulo: 'Ingeniería Backend' }, { id: 4, titulo: 'Ingeniería de Datos' }, { id: 5, titulo: 'Marketing Digital Estratégico' }],
    '/libros/3': { id: 3, titulo: 'Ingeniería Backend', categoria: 'manual' },
    '/usuarios': [{ id: 1, nombre: 'Lector', rol: 'cliente' }]
  };
  $('#apiSend').addEventListener('click', () => {
    const m = $('#apiMethod').value, r = $('#apiRoute').value, st = $('#apiStatus'), out = $('#apiOut');
    st.className = 'status wait'; st.textContent = m + ' ' + r + ' ...'; out.textContent = '{ }';
    setTimeout(() => {
      let code = 200, body;
      if (!db[r]) { code = 404; body = { error: 'Recurso no encontrado' }; }
      else if (m === 'GET') body = db[r];
      else if (m === 'POST') { code = r === '/libros' || r === '/usuarios' ? 201 : 405; body = code === 201 ? { mensaje: 'Recurso creado', id: 99 } : { error: 'Método no permitido' }; }
      else { code = r === '/libros/3' ? 204 : 403; body = code === 204 ? { mensaje: 'Eliminado, sin contenido' } : { error: 'Acción prohibida' }; }
      st.className = 'status ' + (code < 400 ? 'ok' : 'err');
      st.textContent = `${m} ${r}  ->  ${code}`;
      out.textContent = JSON.stringify(body, null, 2);
    }, 600);
  });

  /* ===== Datos: tabla y SQL ===== */
  const ventas = [
    { id: 1, p: 'Manual Frontend', r: 'Norte', v: 320 }, { id: 2, p: 'Manual Backend', r: 'Sur', v: 450 }, { id: 3, p: 'Manual Datos', r: 'Centro', v: 210 },
    { id: 4, p: 'Manual Software', r: 'Norte', v: 510 }, { id: 5, p: 'Manual Marketing', r: 'Sur', v: 180 }, { id: 6, p: 'Nueva Nación VI', r: 'Centro', v: 640 },
    { id: 7, p: 'Manual Datos', r: 'Norte', v: 390 }, { id: 8, p: 'Manual Frontend', r: 'Centro', v: 275 }
  ];
  function updData() {
    const reg = $('#dRegion').value, ord = $('#dOrder').value, min = +$('#dMin').value;
    let rows = ventas.filter(x => (!reg || x.r === reg) && x.v >= min);
    rows.sort((a, b) => ord === 'ventas' ? b.v - a.v : a.id - b.id);
    $('#sqlCode').textContent = `SELECT id, producto, region, ventas\nFROM ventas\nWHERE ventas >= ${min}${reg ? `\n  AND region = '${reg}'` : ''}\nORDER BY ${ord === 'ventas' ? 'ventas DESC' : 'id ASC'};`;
    $('#dBody').innerHTML = rows.map(x => `<tr><td>${x.id}</td><td>${x.p}</td><td>${x.r}</td><td>${x.v}</td></tr>`).join('') || '<tr><td colspan="4">Sin resultados</td></tr>';
    const sum = rows.reduce((a, x) => a + x.v, 0);
    $('#dSummary').textContent = `Filas: ${rows.length}  |  SUM(ventas): ${sum}  |  AVG(ventas): ${rows.length ? (sum / rows.length).toFixed(1) : 0}`;
  }
  ['dRegion', 'dOrder', 'dMin'].forEach(id => $('#' + id).addEventListener('change', updData));
  updData();

  /* ===== Marketing: embudo ===== */
  function updFunnel() {
    const vis = +$('#mVis').value, l = +$('#mLead').value, b = +$('#mBuy').value, pr = +$('#mPrice').value;
    $('#vVis').textContent = vis; $('#vLead').textContent = l; $('#vBuy').textContent = b; $('#vPrice').textContent = pr;
    const leads = Math.round(vis * l / 100), cli = Math.round(leads * b / 100), ing = cli * pr;
    const fmt = n => n.toLocaleString('es-CO');
    const set = (id, w, t) => { const el = $('#' + id); el.style.width = w + '%'; el.textContent = t; };
    set('fn1', 100, `${fmt(vis)} visitas`);
    set('fn2', Math.max(l * 3, 42), `${fmt(leads)} contactos`);
    set('fn3', Math.max(l * b / 40, 30), `${fmt(cli)} clientes`);
    set('fn4', 24, `${fmt(ing)} USD`);
    $('#fn4').style.minWidth = '150px';
  }
  ['mVis', 'mLead', 'mBuy', 'mPrice'].forEach(id => $('#' + id).addEventListener('input', updFunnel));
  updFunnel();

  /* ===== Novela ===== */
  const flip = $('#flip');
  flip.addEventListener('click', () => {
    const on = flip.classList.toggle('on');
    $('#flipHint').textContent = on ? 'Toca para volver a la portada' : 'Toca para ver la contraportada';
  });
  const principles = {
    'Justicia': 'Sin justicia real, las leyes son solo palabras. Una nación nueva puede diseñar tribunales accesibles, transparentes y verificables desde el primer día.',
    'Tecnología': 'La tecnología amplifica lo que existe: puede dar transparencia o vigilancia. El reto es decidir quién la controla y cómo se audita.',
    'Educación': 'Una población que piensa de forma crítica es la mejor defensa contra el abuso de poder. La educación sostiene a las demás instituciones.',
    'Bien común': 'Priorizar el bien común obliga a equilibrar libertad individual y responsabilidad colectiva, uno de los dilemas centrales de la novela.',
    'Ética': 'Las reglas se pueden reescribir, pero la ética orienta cómo se aplican. Sin ella, incluso el mejor diseño institucional se desvirtúa.'
  };
  const pBox = $('#principles'), refl = $('#reflection');
  pBox.innerHTML = Object.keys(principles).map(k => `<button>${k}</button>`).join('');
  pBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', pBox).forEach(x => x.classList.remove('active')); b.classList.add('active');
    refl.textContent = principles[b.textContent];
  });

  /* ===== FAQ: un solo detalle abierto ===== */
  $$('#faqList details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) $$('#faqList details').forEach(o => { if (o !== d) o.open = false; });
  }));
});
