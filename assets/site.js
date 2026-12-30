const WHATSAPP = '971559691075';

// Navigation
const menu = document.querySelector('#menu');
const nav = document.querySelector('.nav');
const dropdown = nav.querySelector('details');

function closeMenu() {
  dropdown.open = false;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', e => {
  if (!e.target.closest('.nav,#menu')) closeMenu();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const focus = nav.classList.contains('open') ? menu : dropdown.open ? dropdown.querySelector('summary') : null;
  closeMenu();
  focus?.focus();
});

// Google Analytics: record calls and WhatsApp clicks as leads
function track(method) {
  if (typeof gtag === 'function') gtag('event', 'generate_lead', { method, page: location.pathname });
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  if (link.href.startsWith('tel:')) track('phone');
  else if (link.href.includes('wa.me/')) track('whatsapp');
  else if (link.href.startsWith('mailto:')) track('email');
});

// Enquiry forms open WhatsApp with the details filled in
document.querySelectorAll('form.enquiry').forEach(form => {
  const service = form.elements.Service;
  const repeat = form.querySelector('[data-repeat]');

  if (service) {
    const wanted = new URLSearchParams(location.search).get('service');
    if (wanted && [...service.options].some(o => o.dataset.id === wanted)) {
      service.selectedIndex = [...service.options].findIndex(o => o.dataset.id === wanted);
    }
  }
  if (service && repeat) {
    const input = repeat.querySelector('input');
    const update = () => {
      const recurring = ['3', '4'].includes(service.selectedOptions[0].dataset.id);
      repeat.hidden = !recurring;
      input.disabled = !recurring;
      input.required = recurring;
    };
    service.addEventListener('change', update);
    update();
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const lines = ['Hello Prime Safe Drive, I would like a quote.'];
    for (const [name, raw] of new FormData(form)) {
      const value = String(raw).replace(/[<>\x00-\x1f]/g, ' ').trim();
      if (value) lines.push(name + ': ' + value);
    }
    track('form');
    location.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
  });
});

// Preview from a folder (file://): point clean URLs such as /about at about.html
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href^="/"]').forEach(a => {
    const [, page, rest] = a.getAttribute('href').match(/^\/([^?#]*)(.*)$/);
    a.setAttribute('href', (page || 'index') + '.html' + rest);
  });
}
