// One script for every look: the macro calculator, the contact form, the link back to the picker.
// Hooks a look keeps: form#calc (gender, age, height, weight, activity) + #calc-out, form#contact + #contact-out.

// Screens wider than 1600 px: scale the whole page up so it fills the width, in proportion.
// CSS cannot divide 100vw by a length in every browser yet; move this to CSS when it can.
// --z lets a stylesheet divide a viewport height by the scale, so a hero still fits one screen.
const fit = () => {
  const z = Math.max(1, window.innerWidth / 1600);
  document.documentElement.style.zoom = z;
  document.documentElement.style.setProperty('--z', z);
};
fit();
addEventListener('resize', fit);

const ACTIVITY ={ sedentary: 1.2, light: 1.375, moderate: 1.55, heavy: 1.725, athlete: 1.9 };

// Mifflin-St Jeor. Protein 2 g/kg, fat 25% of calories, carbohydrate the rest.
function macros({ gender, age, height, weight, activity }) {
  const bmr = 10 * weight + 6.25 * height - 5 * age + (gender === 'female' ? -161 : 5);
  const tdee = bmr * ACTIVITY[activity];
  const protein = 2 * weight;
  const fat = (tdee * 0.25) / 9;
  const carbs = Math.max(0, (tdee - protein * 4 - fat * 9) / 4);
  return { bmr, tdee, protein, fat, carbs };
}

// Self-check: 80 kg, 180 cm, 30 years, male, moderate.
console.assert(Math.round(macros({ gender: 'male', age: 30, height: 180, weight: 80, activity: 'moderate' }).tdee) === 2759, 'macros() is off');

const calc = document.querySelector('#calc');
const out = document.querySelector('#calc-out');
if (calc && out) {
  calc.addEventListener('submit', (event) => {
    event.preventDefault();
    const f = new FormData(calc);
    const r = macros({
      gender: f.get('gender'),
      age: +f.get('age'),
      height: +f.get('height'),
      weight: +f.get('weight'),
      activity: f.get('activity'),
    });
    const row = (label, value, unit) =>
      `<div class="calc-row"><span>${label}</span><strong>${Math.round(value)}<small> ${unit}</small></strong></div>`;
    out.innerHTML =
      row('BMR', r.bmr, 'kcal') + row('TDEE', r.tdee, 'kcal') +
      row('Protein', r.protein, 'g') + row('Carbs', r.carbs, 'g') + row('Fats', r.fat, 'g');
  });
}

// The pitch has no server: the form answers on the page and sends nothing.
const contact = document.querySelector('#contact');
const contactOut = document.querySelector('#contact-out');
if (contact && contactOut) {
  contact.addEventListener('submit', (event) => {
    event.preventDefault();
    contactOut.textContent = 'Demo page: nothing was sent.';
  });
}

document.body.insertAdjacentHTML(
  'beforeend',
  '<a href="../" style="position:fixed;left:12px;bottom:12px;z-index:999;padding:8px 14px;border-radius:999px;background:#111;color:#fff;font:600 12px/1 system-ui,sans-serif;text-decoration:none;border:1px solid #fff5">← All versions</a>'
);
