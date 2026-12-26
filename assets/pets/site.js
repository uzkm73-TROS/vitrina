const form = document.querySelector('#request');
const fields = form.elements;
const result = document.querySelector('#result');
const draft = document.querySelector('#draft');

const copyStatus = document.querySelector('#status');




function validateBreed() {
  const message = fields.breed.value && !fields.breed.value.trim() ? 'Укажите питомца и породу.' : '';
  fields.breed.setCustomValidity(message);
}

form.hidden = false;
fields.breed.addEventListener('input', validateBreed);
form.addEventListener('input', (event) => {
  if (event.target !== draft) result.hidden = true;
});

document.querySelectorAll('[data-care]').forEach((link) => {
  link.addEventListener('click', () => {
    fields.care.value = link.dataset.care;
    fields.breed.value = link.dataset.breed;
    validateBreed();
    result.hidden = true;
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  validateBreed();
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  function line(name, label) {
    const value = values.get(name).trim();
    return value ? label + ': ' + value : '';
  }
  draft.value = [
    'Здравствуйте! Хочу записаться на груминг в «Сладкие булочки».',
    'Услуга: ' + fields.care.selectedOptions[0].textContent,
    line('breed', 'Питомец'),
    line('coat', 'Состояние шерсти'),
    line('wash', 'Мытьё'),
    line('dry', 'Сушка'),
    line('time', 'Удобное время'),
    line('note', 'Пожелания'),
    'Подскажите, пожалуйста, свободное время и стоимость.'
  ].filter(Boolean).join('\n');
  copyStatus.textContent = '';

  result.hidden = false;
  draft.focus();
});

draft.addEventListener('input', () => {
  copyStatus.textContent = '';

});

document.querySelector('#copy').addEventListener('click', async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(draft.value);
    copied = true;
  } catch {
    draft.focus();
    draft.select();
    copied = document.execCommand('copy');
  }
  copyStatus.textContent = copied ? 'Сообщение скопировано.' : 'Текст выделен. Выберите «Копировать».';
});

const gallery = document.querySelector('#gallery');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
gallery.addEventListener('click', (event) => {
  const link = event.target.closest('.photo');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !lightbox.showModal) return;

  event.preventDefault();
  lightboxImage.src = link.href;
  lightboxImage.alt = link.querySelector('img').alt;
  caption.textContent = lightboxImage.alt;
  lightbox.showModal();
});

const hero = document.querySelector('.hero');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let motionFrame = 0;
function renderMotion() {
  motionFrame = 0;
  const progress = (65 - hero.getBoundingClientRect().top) / (hero.offsetHeight * .74);
  hero.style.setProperty('--exit', Math.max(0, Math.min(1, progress)).toFixed(3));
}
function scheduleMotion() {
  if (!motionFrame) motionFrame = requestAnimationFrame(renderMotion);
}
function syncMotion() {
  document.documentElement.classList.toggle('motion', !reducedMotion.matches);
  if (reducedMotion.matches) {
    window.removeEventListener('scroll', scheduleMotion);
    window.removeEventListener('resize', scheduleMotion);
  } else {
    window.addEventListener('scroll', scheduleMotion, { passive: true });
    window.addEventListener('resize', scheduleMotion);
    scheduleMotion();
  }
}
reducedMotion.addEventListener('change', syncMotion);
syncMotion();

window.Vibe.mount(document.querySelector('.v-page'));
