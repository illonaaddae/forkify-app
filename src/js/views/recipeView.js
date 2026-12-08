import View from './View.js';

import { el, fragment, icon, safeUrl } from './dom.js';
import { Fraction } from 'fractional';

class RecipeView extends View {
  _parentElement = document.querySelector('.recipe');
  _errorMessage = 'We could not find that recipe. Please try another one!';
  _message = '';

  addHandlerRender(handler) {
    ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, handler));
  }

  addHandlerUpdateServings(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--update-servings');
      if (!btn) return;
      const { updateTo } = btn.dataset;
      if (+updateTo > 0) handler(+updateTo);
    });
  }

  addHandlerAddBookmark(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--bookmark');
      if (!btn) return;
      handler();
    });
  }

  _generateMarkup() {
    const {
      image,
      title,
      cookingTime,
      servings,
      key,
      bookmarked,
      ingredients,
      publisher,
      sourceUrl,
    } = this._data;

    const servingsButton = updateTo =>
      el(
        'button',
        { class: 'btn--tiny btn--update-servings', 'data-update-to': updateTo },
        icon(updateTo < servings ? 'icon-minus-circle' : 'icon-plus-circle')
      );

    return fragment(
      el(
        'figure',
        { class: 'recipe__fig' },
        el('img', { src: safeUrl(image), alt: title, class: 'recipe__img' }),
        el('h1', { class: 'recipe__title' }, el('span', {}, title))
      ),

      el(
        'div',
        { class: 'recipe__details' },
        el(
          'div',
          { class: 'recipe__info' },
          icon('icon-clock', 'recipe__info-icon'),
          el(
            'span',
            { class: 'recipe__info-data recipe__info-data--minutes' },
            cookingTime
          ),
          el('span', { class: 'recipe__info-text' }, 'minutes')
        ),
        el(
          'div',
          { class: 'recipe__info' },
          icon('icon-users', 'recipe__info-icon'),
          el(
            'span',
            { class: 'recipe__info-data recipe__info-data--people' },
            servings
          ),
          el('span', { class: 'recipe__info-text' }, 'servings'),
          el(
            'div',
            { class: 'recipe__info-buttons' },
            servingsButton(servings - 1),
            servingsButton(servings + 1)
          )
        ),
        el(
          'div',
          { class: `recipe__user-generated ${key ? '' : 'hidden'}` },
          icon('icon-user')
        ),
        el(
          'button',
          { class: 'btn--round btn--bookmark' },
          icon(`icon-bookmark${bookmarked ? '-fill' : ''}`, '')
        )
      ),

      el(
        'div',
        { class: 'recipe__ingredients' },
        el('h2', { class: 'heading--2' }, 'Recipe ingredients'),
        el(
          'ul',
          { class: 'recipe__ingredient-list' },
          ingredients.map(this._generateMarkupIngredient)
        )
      ),

      el(
        'div',
        { class: 'recipe__directions' },
        el('h2', { class: 'heading--2' }, 'How to cook it'),
        el(
          'p',
          { class: 'recipe__directions-text' },
          'This recipe was carefully designed and tested by ',
          el('span', { class: 'recipe__publisher' }, publisher),
          '. Please check out directions at their website.'
        ),
        el(
          'a',
          {
            class: 'btn--small recipe__btn',
            href: safeUrl(sourceUrl),
            target: '_blank',
            rel: 'noopener noreferrer',
          },
          el('span', {}, 'Directions'),
          icon('icon-arrow-right', 'search__icon')
        )
      )
    );
  }

  _generateMarkupIngredient(ing) {
    return el(
      'li',
      { class: 'recipe__ingredient' },
      icon('icon-check', 'recipe__icon'),
      el(
        'div',
        { class: 'recipe__quantity' },
        ing.quantity ? new Fraction(ing.quantity).toString() : ''
      ),
      el(
        'div',
        { class: 'recipe__description' },
        el('span', { class: 'recipe__unit' }, ing.unit),
        ' ',
        ing.description
      )
    );
  }
}

export default new RecipeView();
