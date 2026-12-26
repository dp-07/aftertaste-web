// Payment-link rules on dist/:
// 1. No page but /patron itself and the 404 may link to /patron (or its old path /coffee) or
//    buymeacoffee.com, or contain a upi:// link (Google Play payment policy): the app opens /,
//    /privacy, /terms, /content-guidelines and /support, and the feature pages and guides are one
//    tap from the home page (owner, 2026-12-27). Plain-text mentions in the synced policy are fine.
// 2. No upi:// link anywhere may carry a payee name (pn=): UPI apps show the
//    bank-verified name, and the site publishes no personal name.
import { relative } from 'node:path';
import { DIST, read, report, requireDist, walkFiles } from './lib.mjs';

requireDist();
const PAYMENT_PAGES = new Set(['patron.html', '404.html']);
const FORBIDDEN = [
  [/href="\/patron[#?"]/i, 'a link to /patron'],
  [/href="\/coffee[#?"]/i, 'a link to /coffee (old path of /patron)'],
  [/buymeacoffee\.com/i, 'buymeacoffee.com'],
  [/upi:\/\//i, 'a upi:// link'],
];
const problems = [];
for (const file of walkFiles(DIST, (p) => /\.(html|xml|txt|json|js|svg)$/.test(p))) {
  const name = relative(DIST, file);
  const text = read(file);
  if (name.endsWith('.html') && !PAYMENT_PAGES.has(name)) {
    for (const [pattern, what] of FORBIDDEN) if (pattern.test(text)) problems.push(`${name}: contains ${what}`);
  }
  for (const m of text.matchAll(/upi:\/\/[^"'\s<>]*/gi)) {
    if (/[?&;]pn=/i.test(m[0])) problems.push(`${name}: upi:// link has a payee name (pn=)`);
  }
}
report('payment links (only on /patron and the 404; no pn= in upi:// links)', problems);
