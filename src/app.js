import {getRandomColor} from './utils';

export default function initApp() {
  const btn = document.createElement('button');
  btn.classList.add('button');
  btn.textContent = 'Изменить цвет страницы';
  document.body.appendChild(btn);

  addEventListener('click', () => { 
    const color = getRandomColor();
    document.body.style.backgroundColor = color;
});
    console.log('Hello world');
}
