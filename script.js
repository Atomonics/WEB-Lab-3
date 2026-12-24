// ЛР3. Запуск CSS-анимаций. Сичкар С. А., ИВТ-6.
function replay(element) {
  element.classList.remove('playing');
  void element.offsetWidth;
  element.classList.add('playing');
}
const cradle = document.querySelector('#cradle');
if (cradle) cradle.addEventListener('click', () => replay(cradle));
const writing = document.querySelector('.writing-stage');
if (writing) replay(writing);
document.querySelectorAll('[data-replay]').forEach(button => {
  button.addEventListener('click', () => replay(document.querySelector('.' + button.dataset.replay)));
});
const antsButton = document.querySelector('#ants-toggle');
if (antsButton) antsButton.addEventListener('click', () => {
  const paused = document.querySelector('.ants-stage').classList.toggle('paused');
  antsButton.textContent = paused ? 'Продолжить' : 'Пауза';
  antsButton.setAttribute('aria-pressed', String(paused));
});
document.querySelectorAll('.hero').forEach(hero => {
  hero.addEventListener('click', () => {
    replay(hero);
    if (hero.classList.contains('hulk')) replay(document.querySelector('.marvel-stage'));
  });
});
