import { el, fragment, icon } from './dom.js';

export default class View {
  _data;

  /**
   * Render the received object to the DOM
   * @param {Object | Object[]} data The data to be rendered (e.g. recipe)
   * @param {boolean} [render=true] If false, return the DOM nodes instead of rendering them
   * @returns {undefined | DocumentFragment} DOM nodes are returned if render=false
   * @this {Object} View instance
   * @author Illona Addae
   * @todo Finish implementation
   */
  render(data, render = true) {
    if (!data || (Array.isArray(data) && data.length === 0))
      return this.renderError();

    this._data = data;
    const nodes = this._generateMarkup();

    if (!render) return nodes;

    this._clear();
    this._parentElement.append(nodes);
  }

  update(data) {
    this._data = data;
    const newDOM = fragment(this._generateMarkup());

    const newElements = Array.from(newDOM.querySelectorAll('*'));
    const curElements = Array.from(this._parentElement.querySelectorAll('*'));

    newElements.forEach((newEl, i) => {
      const curEl = curElements[i];
      if (!curEl) return;

      // Updates changed TEXT
      if (
        !newEl.isEqualNode(curEl) &&
        newEl.firstChild?.nodeType === Node.TEXT_NODE &&
        newEl.firstChild.nodeValue.trim() !== ''
      ) {
        curEl.textContent = newEl.textContent;
      }

      // Updates changed ATTRIBUES
      if (!newEl.isEqualNode(curEl))
        Array.from(newEl.attributes).forEach(attr =>
          curEl.setAttribute(attr.name, attr.value)
        );
    });
  }

  _clear() {
    this._parentElement.replaceChildren();
  }

  renderSpinner() {
    this._clear();
    this._parentElement.append(
      el('div', { class: 'spinner' }, icon('icon-loader'))
    );
  }

  renderError(message = this._errorMessage) {
    this._clear();
    this._parentElement.append(
      el(
        'div',
        { class: 'error' },
        el('div', {}, icon('icon-alert-triangle')),
        el('p', {}, message)
      )
    );
  }

  renderMessage(message = this._message) {
    this._clear();
    this._parentElement.append(
      el(
        'div',
        { class: 'message' },
        el('div', {}, icon('icon-smile')),
        el('p', {}, message)
      )
    );
  }
}
