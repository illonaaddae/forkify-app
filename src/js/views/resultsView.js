import View from './View.js';
import previewView from './previewView.js';
import { fragment } from './dom.js';

class ResultsView extends View {
  _parentElement = document.querySelector('.results');
  _errorMessage = 'No recipes found for your query! Please try again ;)';
  _message = '';

  _generateMarkup() {
    return fragment(
      this._data.map(result => previewView.render(result, false))
    );
  }
}

export default new ResultsView();
