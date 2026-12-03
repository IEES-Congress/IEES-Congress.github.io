// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
});

// Programme tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

// Countdown
const cd = document.getElementById('countdown');
const start = new Date('2027-04-14T09:00:00');
function tick() {
  const ms = start - new Date();
  if (ms <= 0) { cd.textContent = 'The congress is under way.'; return; }
  cd.textContent = `Congress opens in ${Math.floor(ms / 864e5)} days and ${Math.floor((ms % 864e5) / 36e5)} hours`;
}
tick();
setInterval(tick, 60000);

// Registration form
const form = document.getElementById('reg');
const status = document.getElementById('status');
function flag(input, msg) {
  input.classList.toggle('bad', !!msg);
  input.closest('label').querySelector('.err').textContent = msg;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, consent } = form.elements;
  let ok = true;
  if (name.value.trim().length < 2) { flag(name, 'Enter your full name.'); ok = false; } else flag(name, '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { flag(email, 'Enter a valid email, like name@example.org.'); ok = false; } else flag(email, '');
  if (!consent.checked) { flag(consent, 'Tick the box to continue.'); ok = false; } else flag(consent, '');
  if (!ok) { status.textContent = ''; return; }
  // Replace with a real request to your server or form service.
  status.textContent = `Thank you, ${name.value.trim()}. We will email you payment details.`;
  form.reset();
});

// Speaker biographies
const dlg = document.getElementById('bio');
document.querySelectorAll('.grid2 li').forEach((li) => {
  const b = document.createElement('button');
  b.className = 'bio-btn'; b.type = 'button'; b.textContent = 'Read biography';
  li.querySelector('div').append(b);
  b.addEventListener('click', () => {
    dlg.querySelector('h3').textContent = li.querySelector('h3').textContent;
    dlg.querySelector('.role').textContent = li.querySelector('p').textContent;
    dlg.showModal();
  });
});
dlg.querySelector('button').addEventListener('click', () => dlg.close());
