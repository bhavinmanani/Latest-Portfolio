/*
  Entry point. Each feature lives in its own small module in js/modules/.
  The page works without JavaScript; these modules add the interactive parts.
*/
import { initNav } from './modules/nav.js';
import { initLens } from './modules/lens.js';
import { initFilter } from './modules/filter.js';
import { initReveal } from './modules/reveal.js';
import { initContour } from './modules/contour.js';
import { initLangSwitch } from './modules/lang.js';

initNav();
initLens();
initFilter();
initReveal();
initContour();
initLangSwitch();
