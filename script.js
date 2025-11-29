const DomElement = function (
  selector,
  height,
  width,
  bg,
  fontSize,
  position = 'static',
) {
  this.selector = selector;
  this.height = height;
  this.width = width;
  this.bg = bg;
  this.fontSize = fontSize;
  this.position = position;

  this.create = function () {
    let element;

    if (this.selector.startsWith('.')) {
      element = document.createElement('div');
      element.classList.add(this.selector.slice(1));
    } else if (this.selector.startsWith('#')) {
      element = document.createElement('p');
      element.id = this.selector.slice(1);
    }

    element.textContent = 'Новый элемент';
    element.style.cssText = `
        height: ${this.height}px;
        width: ${this.width}px;
        background-color: ${this.bg};
        font-size: ${this.fontSize}px;
        position: ${this.position};
      `;

    document.body.appendChild(element);
  };
};

const newDiv = new DomElement('.myDiv', 100, 200, 'lightblue', 16);
const newDiv1 = new DomElement('#myDiv', 300, 100, 'pink', 16);
const square = new DomElement(
  '.square',
  100,
  100,
  'lightgreen',
  14,
  'absolute',
);
newDiv.create();
newDiv1.create();

document.addEventListener('DOMContentLoaded', () => {
  square.create();

  const el = document.querySelector('.square');

  let top = 100;
  let left = 100;

  el.style.top = top + 'px';
  el.style.left = left + 'px';

  document.addEventListener('keydown', (e) => {
    const step = 10;

    switch (e.key) {
      case 'ArrowUp':
        top -= step;
        break;

      case 'ArrowDown':
        top += step;
        break;

      case 'ArrowLeft':
        left -= step;
        break;

      case 'ArrowRight':
        left += step;
        break;

      default:
        return;
    }

    el.style.top = top + 'px';
    el.style.left = left + 'px';
  });
});
