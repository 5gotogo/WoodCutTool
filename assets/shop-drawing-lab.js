import { HANDOFF_KEY, validateProject } from './cut-handoff-model.js';

const lab = document.querySelector('.drawing-lab');
const lesson = JSON.parse(lab.querySelector('#lesson').textContent);
const figures = [...lab.querySelectorAll('figure')];
const views = [...lab.querySelectorAll('[data-view]')];
const form = lab.querySelector('form');
const input = form.querySelector('input');
const feedback = lab.querySelector('#feedback');
const release = lab.querySelector('#release');

function selectView(index) {
  figures.forEach((figure, i) => { figure.hidden = i !== index; });
  views.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}

for (const [i, button] of views.entries()) button.addEventListener('click', () => selectView(i));
figures[0].querySelector('.target').addEventListener('click', () => selectView(1));
lab.querySelector('.switches').hidden = false;
selectView(0);
form.hidden = false;
input.addEventListener('input', () => {
  release.hidden = true;
  feedback.textContent = '';
  lab.classList.remove('trace');
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const answer = input.valueAsNumber;
  release.hidden = answer !== lesson.answer;
  selectView(1);
  lab.classList.add('trace');
  if (release.hidden) {
    feedback.textContent = answer === lesson.common ? lesson.hint :
      'Trace the two highlighted ends in the detail. Read the caption and try again, or open the dimension chain below.';
    return;
  }
  feedback.textContent = 'Correct. ' + lesson.formula;
});
lab.querySelector('#send')?.addEventListener('click', () => {
  try {
    sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(validateProject(lesson.handoff)));
    location.assign('/plywood-cut-calculator/#import-cut-list');
  } catch {
    feedback.textContent = 'This tab could not transfer the part. Use the checked dimensions below for manual entry.';
  }
});
lab.querySelector('#print')?.addEventListener('click', () => window.print());
