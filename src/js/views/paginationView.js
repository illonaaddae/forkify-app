import View from './View.js';

import { el, fragment, icon } from './dom.js';

class paginationView extends View {
  _parentElement = document.querySelector('.pagination');

  addHandlerClick(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return; // If no btn was clicked, do nothing

      const goToPage = +btn.dataset.goto;
      handler(goToPage);
    });
  }

  _generateMarkup() {
    const curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );

    const prevButton = () =>
      el(
        'button',
        {
          'data-goto': curPage - 1,
          class: 'btn--inline pagination__btn--prev',
        },
        icon('icon-arrow-left', 'search__icon'),
        el('span', {}, curPage - 1)
      );
    const nextButton = () =>
      el(
        'button',
        {
          'data-goto': curPage + 1,
          class: 'btn--inline pagination__btn--next',
        },
        el('span', {}, curPage + 1),
        icon('icon-arrow-right', 'search__icon')
      );

    // Page 1, and there are other pages
    if (curPage === 1 && numPages > 1) return nextButton();

    // Last page
    if (curPage === numPages && numPages > 1) return prevButton();

    // Other page
    if (curPage < numPages) return fragment(prevButton(), nextButton());

    // Page 1, and there are NO other pages
    return fragment();
  }
}

export default new paginationView();
