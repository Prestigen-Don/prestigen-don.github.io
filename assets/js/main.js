const button = document.querySelector('#language');
const title = document.title;
function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = lang === 'ko' ? button.dataset.title : title;
  button.textContent = lang === 'ko' ? 'English' : '한국어';
  button.lang = lang === 'ko' ? 'en' : 'ko';
}
try {
  if (localStorage.getItem('language') === 'ko') setLanguage('ko');
} catch {}
button.hidden = false;
button.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'ko' ? 'en' : 'ko';
  setLanguage(lang);
  try { localStorage.setItem('language', lang); } catch {}
});
