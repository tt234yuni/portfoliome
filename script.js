const buttons = document.querySelectorAll('.timeline button');
const works = document.querySelectorAll('.works article');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const type = button.dataset.filter;
    buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
    works.forEach((work) => {
      work.hidden = type !== 'all' && work.dataset.type !== type;
    });
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
