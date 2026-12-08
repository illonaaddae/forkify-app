import icons from 'url:../../img/icons.svg'; // Parcel 2

const SVG_NS = 'http://www.w3.org/2000/svg';
const SAFE_PROTOCOLS = ['http:', 'https:'];

// The API returns some text HTML-encoded (e.g. "Salami &amp; peppadew").
// A <textarea> in an inert document parses its content as RCDATA: entities
// are decoded, tags stay text, and nothing can execute.
const decoder = document.implementation
  .createHTMLDocument('')
  .createElement('textarea');

const decodeText = function (text) {
  if (!text.includes('&')) return text;
  decoder.innerHTML = text;
  return decoder.value;
};

// URLs are used exactly as given: decoding would turn "&region=" into "®ion=".
const URL_ATTRIBUTES = ['href', 'src'];

const appendChildren = function (parent, children) {
  children
    .flat()
    .filter(child => child !== null && child !== undefined && child !== false)
    .forEach(child =>
      parent.append(
        child instanceof Node
          ? child
          : document.createTextNode(decodeText(String(child)))
      )
    );
  return parent;
};

const setAttributes = function (element, attrs) {
  Object.entries(attrs).forEach(([name, value]) => {
    if (value === null || value === undefined || value === false) return;
    const text = String(value);
    element.setAttribute(
      name,
      URL_ATTRIBUTES.includes(name) ? text : decodeText(text)
    );
  });
  return element;
};

/**
 * Create an HTML element. Strings in `children` become text nodes, never markup.
 */
export const el = function (tag, attrs = {}, ...children) {
  return appendChildren(
    setAttributes(document.createElement(tag), attrs),
    children
  );
};

export const fragment = function (...children) {
  return appendChildren(document.createDocumentFragment(), children);
};

export const icon = function (name, className) {
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `${icons}#${name}`);
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className !== undefined) svg.setAttribute('class', className);
  svg.append(use);
  return svg;
};

/**
 * Return the URL if it is an absolute http(s) URL, otherwise '#'.
 */
export const safeUrl = function (url) {
  try {
    const parsed = new URL(String(url));
    return SAFE_PROTOCOLS.includes(parsed.protocol) ? parsed.href : '#';
  } catch {
    return '#';
  }
};
