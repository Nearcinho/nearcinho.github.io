(function () {
'use strict';
var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var header = document.querySelector('.site-header');
window.dataLayer = window.dataLayer || [];
function track(name, extra) {
try {
var payload = { event: 'jocc_' + name };
if (extra) {
for (var k in extra) {
if (Object.prototype.hasOwnProperty.call(extra, k)) payload[k] = extra[k];
}
}
window.dataLayer.push(payload);
} catch (e) {  }
}
if (header) {
var ticking = false;
var updateHeader = function () {
header.setAttribute('data-scrolled', window.scrollY > 24 ? 'true' : 'false');
ticking = false;
};
updateHeader();
window.addEventListener('scroll', function () {
if (!ticking) {
ticking = true;
window.requestAnimationFrame(updateHeader);
}
}, { passive: true });
}
var subItem = document.querySelector('.nav-item-sub');
var subBtn = document.querySelector('.sub-toggle');
if (subItem && subBtn) {
var pinnedByClick = false;
var hovering = false;
var suppressHover = false;
var closeTimer = null;
var cancelClose = function () {
if (closeTimer) {
window.clearTimeout(closeTimer);
closeTimer = null;
}
};
var renderSub = function (focusBtn) {
var open = pinnedByClick || (hovering && !suppressHover);
subBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
subItem.classList.toggle('is-open', open);
if (focusBtn) subBtn.focus();
};
var closeSubAll = function (focusBtn) {
cancelClose();
pinnedByClick = false;
hovering = false;
suppressHover = true;
renderSub(focusBtn);
};
var applyLeave = function () {
closeTimer = null;
var panelEl = subItem.querySelector('.nav-dropdown');
var focoEnPanel = panelEl && document.activeElement && panelEl.contains(document.activeElement);
if (subItem.matches(':hover') || focoEnPanel) return;
hovering = false;
suppressHover = false;
pinnedByClick = false;
renderSub(false);
};
subBtn.addEventListener('click', function (e) {
e.preventDefault();
cancelClose();
suppressHover = false;
pinnedByClick = !pinnedByClick;
renderSub(false);
});
subItem.addEventListener('mouseenter', function () {
cancelClose();
suppressHover = false;
});
subItem.addEventListener('mousemove', function () {
cancelClose();
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !hovering) {
hovering = true;
renderSub(false);
}
});
subItem.addEventListener('mouseleave', function () {
cancelClose();
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
closeTimer = window.setTimeout(applyLeave, 100);
} else {
applyLeave();
}
});
subItem.addEventListener('focusin', function (e) {
cancelClose();
if (e.target.closest('.nav-dropdown')) {
pinnedByClick = true;
renderSub(false);
}
});
subItem.addEventListener('focusout', function (e) {
if (!subItem.contains(e.relatedTarget) && !pinnedByClick) closeSubAll(false);
});
document.addEventListener('click', function (e) {
if (!subItem.contains(e.target)) {
pinnedByClick = false;
hovering = false;
renderSub(false);
}
});
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && (pinnedByClick || subItem.classList.contains('is-open'))) {
closeSubAll(true);
}
});
}
var mobileMenu = document.getElementById('mobile-menu');
if (mobileMenu) {
var closeBtn = mobileMenu.querySelector('.menu-close');
var summaryBtn = mobileMenu.querySelector('.menu-summary');
var panel = mobileMenu.querySelector('.mobile-panel');
var pageMain = document.querySelector('main');
var pageFooter = document.querySelector('footer');
var setModalState = function (open) {
document.body.classList.toggle('menu-is-open', open);
if ('inert' in HTMLElement.prototype) {
if (pageMain) pageMain.inert = open;
if (pageFooter) pageFooter.inert = open;
}
};
mobileMenu.addEventListener('toggle', function () {
var isOpen = mobileMenu.open;
setModalState(isOpen);
if (isOpen) {
track('menu_open');
if (closeBtn) closeBtn.focus();
}
});
if (closeBtn) {
closeBtn.addEventListener('click', function () {
mobileMenu.open = false;
setModalState(false);
if (summaryBtn) summaryBtn.focus();
});
}
mobileMenu.querySelectorAll('a').forEach(function (a) {
a.addEventListener('click', function () {
mobileMenu.open = false;
setModalState(false);
});
});
document.addEventListener('keydown', function (e) {
if (!mobileMenu.open) return;
if (e.key === 'Escape') {
e.preventDefault();
mobileMenu.open = false;
setModalState(false);
if (summaryBtn) summaryBtn.focus();
return;
}
if (e.key === 'Tab' && panel) {
var focusables = panel.querySelectorAll('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])');
var visible = [];
for (var i = 0; i < focusables.length; i++) {
var el = focusables[i];
if (el.offsetParent !== null) visible.push(el);
}
if (!visible.length) return;
var first = visible[0];
var last = visible[visible.length - 1];
if (e.shiftKey && document.activeElement === first) {
e.preventDefault();
last.focus();
} else if (!e.shiftKey && document.activeElement === last) {
e.preventDefault();
first.focus();
}
}
});
window.addEventListener('resize', function () {
if (window.innerWidth >= 1024 && mobileMenu.open) {
mobileMenu.open = false;
setModalState(false);
}
});
}
var practiceList = document.querySelector('[data-practice-list]');
if (practiceList) {
var triggers = Array.prototype.slice.call(practiceList.querySelectorAll('[data-practice-trigger]'));
var items = Array.prototype.slice.call(practiceList.querySelectorAll('[data-practice-item]'));
var slides = Array.prototype.slice.call(document.querySelectorAll('[data-practice-slide]'));
var caption = document.querySelector('[data-practice-caption-text]');
if (slides.length === triggers.length) {
triggers.forEach(function (link, i) {
var details = document.createElement('details');
details.className = 'practice-mobile';
details.setAttribute('name', 'especialidades');
var summary = document.createElement('summary');
summary.textContent = link.dataset.label;
summary.dataset.number = String(i + 1).padStart(2, '0');
var panel = document.createElement('div');
panel.className = 'practice-panel';
var copy = document.createElement('p');
copy.textContent = link.querySelector('.practice-desc').textContent;
var more = document.createElement('a');
more.href = link.href;
more.textContent = 'Ver servicio';
var contact = document.createElement('a');
contact.href = '/contacto/?area=' + link.pathname.split('/').filter(Boolean).pop();
contact.textContent = 'Solicitar consulta';
contact.dataset.track = 'cta_consulta_area';
panel.append(copy, more, contact);
details.append(summary, panel);
details.addEventListener('toggle', function () {
if (!details.open) return;
activate(i);
if (!panel.querySelector('img')) {
var picture = slides[i].querySelector('picture').cloneNode(true);
picture.querySelectorAll('source').forEach(function (src) { src.sizes = '(max-width: 720px) 90vw, 760px'; });
panel.prepend(picture);
}
});
items[i].append(details);
});
practiceList.classList.add('enhanced');
}
var current = 0;
var activate = function (idx) {
if (idx === current && items[idx].classList.contains('is-active')) return;
current = idx;
items.forEach(function (it, i) { it.classList.toggle('is-active', i === idx); });
slides.forEach(function (sl, i) { sl.classList.toggle('is-active', i === idx); });
if (caption) {
var t = triggers[idx];
caption.textContent = t.getAttribute('data-label');
}
};
triggers.forEach(function (tr, idx) {
tr.addEventListener('mouseenter', function () {
if (window.matchMedia('(hover: hover)').matches) activate(idx);
});
tr.addEventListener('focus', function () { activate(idx); });
tr.addEventListener('keydown', function (e) {
if (e.key === 'ArrowDown') {
e.preventDefault();
triggers[(idx + 1) % triggers.length].focus();
} else if (e.key === 'ArrowUp') {
e.preventDefault();
triggers[(idx - 1 + triggers.length) % triggers.length].focus();
}
});
});
}
if (!reducedMotion && 'IntersectionObserver' in window) {
var home = document.querySelector('.home-main');
var revealEls = document.querySelectorAll(home
? '.about-cell, .section-head, .practice-interactive, .band-header, .problems-ledger, .method-head, .method-steps, .director-portrait, .director-content, .sectors-copy, .sectors-photo, .featured-post, .secondary-post, .footer-cta'
: '[data-reveal]');
var pending = Array.from(revealEls).filter(function (el) {
return el.getBoundingClientRect().top > window.innerHeight * 0.88;
});
if (pending.length) {
var io;
function watchReveals() {
if (io) io.disconnect();
var inset = Math.round(window.innerHeight * 0.18);
io = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (!entry.isIntersecting) return;
var el = entry.target;
if (entry.boundingClientRect.top < window.innerHeight * 0.4) {
el.classList.remove('reveal-ready');
}
el.classList.add('is-visible');
io.unobserve(el);
});
}, { rootMargin: '0px 0px -' + inset + 'px 0px' });
pending.forEach(function (el) {
if (!el.classList.contains('is-visible')) io.observe(el);
});
}
pending.forEach(function (el) { el.classList.add('reveal-ready'); });
watchReveals();
window.addEventListener('resize', watchReveals, { passive: true });
}
}
document.querySelectorAll('a[data-track]').forEach(function (a) {
a.addEventListener('click', function () {
var t = a.getAttribute('data-track');
var extra = a.getAttribute('data-area') ? { content_category: a.getAttribute('data-area') } : undefined;
track(t, extra);
});
});
var mapBtn = document.querySelector('[data-load-map]');
if (mapBtn) {
mapBtn.addEventListener('click', function () {
var facade = document.querySelector('[data-map-facade]');
var src = mapBtn.getAttribute('data-map-src');
if (!facade || !src) return;
facade.innerHTML = '';
var iframe = document.createElement('iframe');
iframe.src = src;
iframe.loading = 'lazy';
iframe.referrerPolicy = 'no-referrer-when-downgrade';
iframe.title = 'Mapa de Google con la ubicación de JOCC Abogados en Calle 12 de Diciembre 617, Zapopan';
iframe.className = 'contact-iframe';
iframe.setAttribute('allowfullscreen', '');
facade.appendChild(iframe);
facade.classList.add('is-loaded');
track('map_load');
});
}
document.querySelectorAll('[data-year]').forEach(function (el) {
el.textContent = String(new Date().getFullYear());
});
var form = document.querySelector('[data-contact-form]');
if (form) {
try {
var params = new URLSearchParams(window.location.search);
var areaParam = params.get('area');
var areaSelect = document.getElementById('f-area');
if (areaParam && areaSelect) {
var opt = areaSelect.querySelector('option[value="' + areaParam.replace(/"/g, '') + '"]');
if (opt) areaSelect.value = areaParam;
}
} catch (e) {  }
var formStarted = false;
form.addEventListener('focusin', function () {
if (!formStarted) {
formStarted = true;
track('form_start');
}
});
var nowLocal = new Date();
var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
var todayIso = nowLocal.getFullYear() + '-' + pad2(nowLocal.getMonth() + 1) + '-' + pad2(nowLocal.getDate());
var date1Input = document.getElementById('f-fecha-1');
var date2Input = document.getElementById('f-fecha-2');
if (date1Input) date1Input.setAttribute('min', todayIso);
if (date2Input) date2Input.setAttribute('min', todayIso);
var getModalidad = function () {
var checked = form.querySelector('input[name="modalidad"]:checked');
return checked ? checked.value : 'meet';
};
var modalidadRadios = form.querySelectorAll('input[name="modalidad"]');
for (var mr = 0; mr < modalidadRadios.length; mr++) {
modalidadRadios[mr].addEventListener('change', function () {
track('meeting_mode_select', { modality: getModalidad() });
});
}
var fields = {
nombre: { el: document.getElementById('f-nombre'), err: document.getElementById('err-nombre'), label: 'Nombre completo' },
area: { el: document.getElementById('f-area'), err: document.getElementById('err-area'), label: 'Área de interés' },
correo: { el: document.getElementById('f-correo'), err: document.getElementById('err-correo'), label: 'Correo electrónico' },
telefono: { el: document.getElementById('f-telefono'), err: document.getElementById('err-telefono'), label: 'Teléfono' },
fecha1: { el: document.getElementById('f-fecha-1'), err: document.getElementById('err-fecha1'), label: 'Fecha de alternativa 1' },
fecha2: { el: document.getElementById('f-fecha-2'), err: document.getElementById('err-fecha2'), label: 'Fecha de alternativa 2' },
mensaje: { el: document.getElementById('f-mensaje'), err: document.getElementById('err-mensaje'), label: 'Mensaje breve' },
privacidad: { el: document.getElementById('f-privacidad'), err: document.getElementById('err-privacidad'), label: 'Aviso de privacidad' }
};
var validateDateValue = function (v) {
if (!v) return '';
var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
if (!m) return 'Elija una fecha válida.';
var yy = parseInt(m[1], 10), mm = parseInt(m[2], 10), dd = parseInt(m[3], 10);
var dt = new Date(yy, mm - 1, dd);
if (dt.getFullYear() !== yy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) return 'Elija una fecha válida.';
if (v < todayIso) return 'Elija una fecha a partir de hoy.';
var dow = dt.getDay();
if (dow === 0 || dow === 6) return 'La oficina atiende de lunes a viernes; elija un día hábil para la cita.';
return '';
};
var validateField = function (key) {
var f = fields[key];
if (!f || !f.el) return true;
var v = f.el.type === 'checkbox' ? f.el.checked : f.el.value.trim();
var msg = '';
if (key === 'nombre' && v.length < 2) msg = 'Indique su nombre completo.';
if (key === 'area' && !v) msg = 'Seleccione el área de interés de su consulta.';
if (key === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Ingrese un correo electrónico válido.';
if (key === 'telefono' && v) {
var digits = v.replace(/\D/g, '');
if (digits.length < 8 || digits.length > 15) msg = 'Ingrese un teléfono válido de 8 a 15 dígitos o deje el campo vacío.';
}
if (key === 'fecha1' || key === 'fecha2') msg = validateDateValue(v);
if (key === 'mensaje' && v.length < 15) msg = 'Escriba una breve descripción de al menos 15 caracteres.';
if (key === 'privacidad' && !v) msg = 'Debe aceptar el Aviso de privacidad para continuar.';
if (msg) {
f.el.setAttribute('aria-invalid', 'true');
f.err.textContent = msg;
f.err.hidden = false;
return false;
}
f.el.removeAttribute('aria-invalid');
f.err.textContent = '';
f.err.hidden = true;
return true;
};
Object.keys(fields).forEach(function (k) {
var ev = fields[k].el.type === 'checkbox' || fields[k].el.type === 'date' || fields[k].el.tagName === 'SELECT' ? 'change' : 'blur';
fields[k].el.addEventListener(ev, function () {
if (fields[k].el.getAttribute('aria-invalid') === 'true' || k === 'privacidad') validateField(k);
});
fields[k].el.addEventListener('input', function () {
if (fields[k].el.getAttribute('aria-invalid') === 'true') validateField(k);
});
});
form.addEventListener('submit', function (e) {
e.preventDefault();
var invalidKeys = [];
Object.keys(fields).forEach(function (k) {
if (!validateField(k)) invalidKeys.push(k);
});
var summary = document.getElementById('form-error-summary');
var result = document.getElementById('form-result');
if (result) result.hidden = true;
if (invalidKeys.length) {
var linksHtml = invalidKeys.map(function (k) {
return '<li><a href="#' + fields[k].el.id + '" class="summary-error-link" data-focus-id="' + fields[k].el.id + '">' + fields[k].label + '</a>: ' + fields[k].err.textContent + '</li>';
}).join('');
summary.innerHTML = '<strong>Revise los siguientes campos antes de continuar:</strong><ul>' + linksHtml + '</ul>';
summary.hidden = false;
summary.querySelectorAll('.summary-error-link').forEach(function (a) {
a.addEventListener('click', function (ev) {
ev.preventDefault();
var target = document.getElementById(a.getAttribute('data-focus-id'));
if (target) target.focus();
});
});
summary.focus();
return;
}
summary.hidden = true;
var btn = form.querySelector('[data-submit-btn]');
var originalHtml = btn.innerHTML;
btn.disabled = true;
btn.setAttribute('aria-busy', 'true');
btn.textContent = 'Preparando mensaje…';
window.setTimeout(function () {
var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
var escHtml = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
var selectText = function (id) { var s = document.getElementById(id); return s && s.options[s.selectedIndex] ? s.options[s.selectedIndex].textContent : ''; };
var formatDateEsMx = function (iso) {
if (!iso) return '';
var p = iso.split('-');
var dt = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
var dows = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
var months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
return dows[dt.getDay()] + ', ' + dt.getDate() + ' de ' + months[dt.getMonth()] + ' de ' + dt.getFullYear();
};
var areaSel = document.getElementById('f-area');
var areaText = areaSel.options[areaSel.selectedIndex] ? areaSel.options[areaSel.selectedIndex].textContent : val('f-area');
var nombre = val('f-nombre');
var empresa = val('f-empresa');
var correo = val('f-correo');
var telefono = val('f-telefono');
var mensaje = val('f-mensaje');
var modalidad = getModalidad();
var modalidadText = modalidad === 'presencial' ? 'Presencial en oficinas de JOCC (Col. Chapalita, Zapopan, Jalisco)' : 'Videollamada (reunión en línea por Google Meet)';
var fecha1 = val('f-fecha-1');
var fecha2 = val('f-fecha-2');
var shortFranja = function (id) {
var mapF = { manana: 'Mañana (9:00–12:00)', mediodia: 'Mediodía (12:00–15:00)', tarde: 'Tarde (15:00–18:00)', indistinta: 'Cualquier franja' };
var sel = document.getElementById(id);
return sel && mapF[sel.value] ? mapF[sel.value] : selectText(id);
};
var alt1Text = fecha1 ? formatDateEsMx(fecha1) + ' — ' + shortFranja('f-franja-1') : 'Sin fecha fija propuesta (flexible)';
var alt2Text = fecha2 ? formatDateEsMx(fecha2) + ' — ' + shortFranja('f-franja-2') : '';
var alt1Full = fecha1 ? formatDateEsMx(fecha1) + ' — ' + selectText('f-franja-1') : 'Sin fecha fija propuesta (flexible)';
var alt2Full = fecha2 ? formatDateEsMx(fecha2) + ' — ' + selectText('f-franja-2') : '';
var disponibilidad = val('f-disponibilidad');
var subject = 'Solicitud de consulta — ' + areaText + (empresa ? ' — ' + empresa : '');
var bodyLines = [
'Estimados abogados de JOCC:',
'',
mensaje,
'',
'--- Datos de contacto ---',
'Nombre: ' + nombre,
'Empresa: ' + (empresa || 'No indicada'),
'Área de interés: ' + areaText,
'Correo: ' + correo,
'Teléfono: ' + (telefono || 'No indicado'),
'',
'--- Preferencia de reunión (propuesta sujeta a confirmación de JOCC) ---',
'Modalidad: ' + modalidadText,
'Alternativa 1 propuesta: ' + alt1Full
];
if (alt2Full) bodyLines.push('Alternativa 2 propuesta: ' + alt2Full);
if (disponibilidad) bodyLines.push('Disponibilidad adicional: ' + disponibilidad);
bodyLines.push('Solicito que un integrante de JOCC confirme conmigo la fecha y hora definitiva de la cita' + (modalidad === 'meet' ? ' y me envíe el enlace de Google Meet a este correo electrónico.' : '.'));
var plainBody = bodyLines.join('\n');
var mailHref = 'mailto:contacto@jocc.mx?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(plainBody);
var waHref = 'https://wa.me/523315942743?text=' + encodeURIComponent(plainBody);
btn.disabled = false;
btn.removeAttribute('aria-busy');
btn.innerHTML = originalHtml;
var summaryHtml = '<ul class="result-summary">' +
'<li><strong>Modalidad:</strong> ' + escHtml(modalidadText) + '</li>' +
'<li><strong>Alternativa 1:</strong> ' + escHtml(alt1Text) + '</li>' +
(alt2Text ? '<li><strong>Alternativa 2:</strong> ' + escHtml(alt2Text) + '</li>' : '') +
(disponibilidad ? '<li><strong>Nota de disponibilidad:</strong> ' + escHtml(disponibilidad) + '</li>' : '') +
'</ul>';
var container = document.getElementById('form-result');
container.innerHTML =
'<div class="result-box">' +
'<p class="result-kicker">Solicitud preparada · No se ha enviado automáticamente</p>' +
'<h3 class="result-title">Su mensaje está listo, ' + escHtml(nombre) + '</h3>' +
'<p class="result-text">Revise sus preferencias y elija el canal para enviarlas. Al recibir su mensaje, alguien del equipo de JOCC le confirmará la fecha y hora definitiva de la cita' + (modalidad === 'meet' ? ' y le enviará el enlace de Google Meet a su correo electrónico:' : ' por correo o por el teléfono de contacto que indicó:') + '</p>' +
summaryHtml +
'<div class="result-actions">' +
'<a class="btn btn-navy" href="' + mailHref.replace(/"/g, '&quot;') + '" data-result-channel="email">Enviar por correo electrónico</a>' +
'<a class="btn btn-outline-navy" href="' + waHref.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer" data-result-channel="whatsapp">Enviar por WhatsApp</a>' +
'</div>' +
'<p class="result-fallback">Si su equipo no abre aplicaciones de correo, escriba directamente a <a href="mailto:contacto@jocc.mx">contacto@jocc.mx</a> con el asunto «' + escHtml(subject) + '».</p>' +
'<button type="button" class="link-underline result-edit-btn" data-edit-form>Editar mi mensaje</button>' +
'</div>';
container.hidden = false;
container.focus();
track('form_prepared', { content_category: areaSelect.value, modality: modalidad });
container.querySelectorAll('[data-result-channel]').forEach(function (a) {
a.addEventListener('click', function () {
track('click_' + a.getAttribute('data-result-channel'), { content_category: areaSelect.value, source: 'form' });
});
});
container.querySelector('[data-edit-form]').addEventListener('click', function () {
container.hidden = true;
document.getElementById('f-mensaje').focus();
});
if (!reducedMotion) {
container.scrollIntoView({ behavior: 'smooth', block: 'center' });
} else {
container.scrollIntoView();
}
}, 320);
});
}
})();