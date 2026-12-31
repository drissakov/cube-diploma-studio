import assert from 'node:assert/strict';
import test from 'node:test';
import {certificatePdf} from '../src/certificates.js';
import {pdfPages, serveAssets} from './pdf-helpers.js';

test('FTO podium PDF prints the official event name for all three places', async (t) => {
  serveAssets(t);
  const winners = ['Алия Нұр', 'Dana Khan', 'Тимур Кәрім'];
  const results = ['21.34', '23.08', '25.91'];
  const pages = await pdfPages(await certificatePdf({
    mode: 'awards', title: 'FTO Open', date: 'January 2', organizers: [{name: 'Dana Lee', role: 'wca'}],
    events: ['fto'], winners: {fto: winners}, results: {fto: results},
  }));
  assert.equal(pages.length, 3);
  for (const [index, ordinal] of ['1st', '2nd', '3rd'].entries()) {
    const text = pages[index].replace(/\s+/g, ' ');
    assert.ok(text.includes(winners[index]) && text.includes(results[index]));
    assert.match(text, new RegExp('has placed ' + ordinal + ' in Face Turning Octahedron with the result of'));
  }
});
