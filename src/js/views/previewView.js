import View from './View.js';
import { el, icon, safeUrl } from './dom.js';

class PreviewView extends View {
  _parentElement = '';

  _generateMarkup() {
    const { id, image, title, publisher, key } = this._data;
    const href = `#${encodeURIComponent(id)}`;
    const isActive = href === window.location.hash;

    return el(
      'li',
      { class: 'preview' },
      el(
        'a',
        {
          class: `preview__link ${isActive ? 'preview__link--active' : ''}`,
          href,
        },
        el(
          'figure',
          { class: 'preview__fig' },
          el('img', { src: safeUrl(image), alt: title })
        ),
        el(
          'div',
          { class: 'preview__data' },
          el('h4', { class: 'preview__title' }, title),
          el('p', { class: 'preview__publisher' }, publisher),
          el(
            'div',
            { class: `preview__user-generated ${key ? '' : 'hidden'}` },
            icon('icon-user')
          )
        )
      )
    );
  }
}

export default new PreviewView();
