// One script for the full site: language, phone menu, food tabs, macro calculator, contact form.
const root = document.documentElement;
const bg = root.lang === 'bg' ? window.BG || {} : null;
const say = (key, en) => (bg && bg[key]) || en;

// Language. Elements carry data-k (text), data-h (markup) or data-p (placeholder) with a key into bg.js.
if (bg) {
  for (const el of document.querySelectorAll('[data-k]')) if (bg[el.dataset.k]) el.textContent = bg[el.dataset.k];
  for (const el of document.querySelectorAll('[data-h]')) if (bg[el.dataset.h]) el.innerHTML = bg[el.dataset.h];
  for (const el of document.querySelectorAll('[data-p]')) if (bg[el.dataset.p]) el.placeholder = bg[el.dataset.p];
}
root.classList.add('ready');
for (const button of document.querySelectorAll('.lang')) {
  button.textContent = bg ? 'EN' : 'БГ';
  button.setAttribute('aria-label', bg ? 'Switch to English' : 'Смени на български');
  button.addEventListener('click', () => {
    try { localStorage.setItem('lang', bg ? 'en' : 'bg'); } catch (e) { /* private mode: the choice does not stay */ }
    location.reload();
  });
}

// Screens wider than 1600 px: scale the whole page up so it fills the width, in proportion.
// --z lets the stylesheet divide a viewport height by the scale, so a hero still fits one screen.
const fit = () => {
  const z = Math.max(1, window.innerWidth / 1600);
  root.style.zoom = z;
  root.style.setProperty('--z', z);
};
fit();
addEventListener('resize', fit);

// Phone menu
const sheet = document.querySelector('.sheet');
const openButton = document.querySelector('.menu-btn');
if (sheet && openButton) {
  const toggle = (open) => {
    sheet.hidden = !open;
    openButton.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? sheet.querySelector('.close') : openButton).focus();
  };
  openButton.addEventListener('click', () => toggle(true));
  sheet.addEventListener('click', (event) => { if (event.target.closest('a, .close')) toggle(false); });
  addEventListener('keydown', (event) => { if (event.key === 'Escape' && !sheet.hidden) toggle(false); });
}

// Food tabs
for (const tab of document.querySelectorAll('.tabs button')) {
  tab.addEventListener('click', () => {
    for (const other of tab.parentElement.children) {
      const on = other === tab;
      other.setAttribute('aria-selected', on);
      document.getElementById(other.getAttribute('aria-controls')).hidden = !on;
    }
  });
}

// Mifflin-St Jeor times activity. Fat loss -500, lean bulk +300. Protein 40%, carbs 30%, fat 30%.
function plans({ gender, age, height, weight, activity }) {
  const tdee = Math.round((10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161)) * activity);
  const plan = (kcal) => ({ kcal, protein: Math.round((0.4 * kcal) / 4), carbs: Math.round((0.3 * kcal) / 4), fat: Math.round((0.3 * kcal) / 9) });
  return { burnFat: plan(tdee - 500), maintain: plan(tdee), leanBulk: plan(tdee + 300) };
}
// Self-check: 80 kg, 180 cm, 30 years, male, moderate.
console.assert(plans({ gender: 'male', age: 30, height: 180, weight: 80, activity: 1.55 }).maintain.kcal === 2759, 'plans() is off');

const calc = document.querySelector('#calc');
const out = document.querySelector('#calc-out');
if (calc && out) {
  calc.addEventListener('submit', (event) => {
    event.preventDefault();
    const f = new FormData(calc);
    const r = plans({ gender: f.get('gender'), age: +f.get('age'), height: +f.get('height'), weight: +f.get('weight'), activity: +f.get('activity') });
    const macro = (key, en, grams) => `<div><dt>${say(key, en)}</dt><dd>${grams} g</dd></div>`;
    const goal = (key, en, p) =>
      `<div class="goal"><h3>${say(key, en)}</h3><strong>${p.kcal} <small>${say('calculator.kcalPerDay', 'kcal/day')}</small></strong>` +
      `<dl>${macro('calculator.protein', 'Protein', p.protein)}${macro('calculator.carbs', 'Carbs', p.carbs)}${macro('calculator.fat', 'Fat', p.fat)}</dl></div>`;
    out.innerHTML =
      goal('calculator.burnFat', 'Burn fat', r.burnFat) + goal('calculator.maintain', 'Maintain', r.maintain) + goal('calculator.leanBulk', 'Lean bulk', r.leanBulk) +
      `<div class="upsell"><p>${say('calculator.upsell', 'Hard to hit these numbers alone? Get a custom meal plan that does the math for you.')}</p>` +
      `<a class="btn" href="${calc.dataset.plan}">${say('calculator.getPlan', 'Get custom plan')}</a></div>`;
  });
}

// The preview has no server: the form answers on the page and sends nothing.
const contact = document.querySelector('#contact');
const contactOut = document.querySelector('#contact-out');
if (contact && contactOut) {
  contact.addEventListener('submit', (event) => {
    event.preventDefault();
    contactOut.textContent = say('x.demo', 'Preview page: the form sends nothing yet.');
  });
}
