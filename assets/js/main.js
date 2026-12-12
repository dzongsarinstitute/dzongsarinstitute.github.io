// The site's one script, bundled by Hugo (layouts/_partials/scripts.html). Each module looks for its own
// elements and does nothing on pages that do not have them. See docs/style-guide.md for what each one drives.
import header from './modules/header.js';
import search from './modules/search.js';
import transitions from './modules/transitions.js';
import stage from './modules/stage.js';
import reveal from './modules/reveal.js';
import route from './modules/route.js';
import filters from './modules/filters.js';
import carousel from './modules/carousel.js';
import pdf from './modules/pdf.js';
import home from './modules/home.js';
import consent from './modules/consent.js';

[consent, home, header, search, transitions, stage, reveal, route, filters, carousel, pdf].forEach((init) => {
  try { init(); } catch (e) { console.error(e); }   // one broken part never stops the others
});
