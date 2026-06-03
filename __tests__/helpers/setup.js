const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.resolve(__dirname, '..', '..', 'index.html'), 'utf-8');

function getDocument() {
  const dom = new JSDOM(html);
  return dom.window.document;
}

module.exports = { getDocument, html };
