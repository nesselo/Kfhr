const toast = document.querySelector('#toast');
const form = document.querySelector('#joinForm');
const nickname = document.querySelector('#nickname');
const acceptRules = document.querySelector('#acceptRules');
const message = document.querySelector('#formMessage');
const pass = document.querySelector('#playerPass');
const savedNick = document.querySelector('#savedNick');

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  showToast('Адрес KCHR скопирован ✓');
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => copyText(button.dataset.copy));
});

function renderPass(nick) {
  if (!nick) return;
  savedNick.textContent = nick;
  pass.hidden = false;
  nickname.value = nick;
  acceptRules.checked = true;
}

try {
  renderPass(localStorage.getItem('kchr_nickname'));
} catch {}

form.addEventListener('submit', event => {
  event.preventDefault();
  const nick = nickname.value.trim();
  message.textContent = '';

  if (nick.length < 2) {
    message.textContent = 'Введи игровой ник Minecraft.';
    nickname.focus();
    return;
  }
  if (!/^[A-Za-z0-9_ .-]{2,32}$/.test(nick)) {
    message.textContent = 'Используй обычный игровой ник без необычных символов.';
    nickname.focus();
    return;
  }
  if (!acceptRules.checked) {
    message.textContent = 'Сначала прочитай и подтверди правила KCHR.';
    acceptRules.focus();
    return;
  }

  try { localStorage.setItem('kchr_nickname', nick); } catch {}
  renderPass(nick);
  showToast(`Добро пожаловать, ${nick}!`);
});
