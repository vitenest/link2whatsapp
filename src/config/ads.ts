/**
 * Ads are managed at vitenest.com, not in this project. ViteNest finds the
 * places below by name: open the website there, press "Find ad places" and
 * visit a tool, a guide and an industry page so that all of them are listed.
 *
 * ViteNest accepts at most 20 custom places per website and 19 are used, so
 * reuse a name instead of adding many. The same place can appear many times on a page, and every
 * spot gets its own ad. ViteNest also adds its own
 * standard places (top, in the text, sidebar, above the footer, bottom bar...).
 */
export const VITENEST_SCRIPT = 'https://vitenest.com/embed.js';
export const VITENEST_SITE_KEY = 'vn_344ad8a9718504bb13812061';

/** Where ViteNest serves the list of ads. Its script asks for exactly this address. */
export const VITENEST_ADS_URL = `${new URL(VITENEST_SCRIPT).origin}/embed/${VITENEST_SITE_KEY}`;

/** The ad network behind the codes in ViteNest. Only makes its ads start sooner: change it when you change network. */
export const AD_NETWORK = 'https://bauval.org';

/** `shares`: the standard ViteNest place whose ad is shown while a place has no ad of its own. */
export const AD_PLACES = {
  'above-tool': { where: 'Above the tool, or at the top of a list or guide', size: '728×90 · mobile 320×100', shares: 'top' },
  'tool-left': { where: 'Left of the tool, on wide screens', size: '160×600', shares: 'sidebar' },
  'tool-right': { where: 'Right of the tool, on wide screens', size: '160×600', shares: 'sidebar' },
  'before-result': { where: 'Between the form and the result of every tool. Loads first, then visitors scroll slowly past it', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'before-result-2': { where: 'Second ad before the result, under the first one', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'after-result': { where: 'Directly under the result', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'below-tool': { where: 'Directly under the tool', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'in-content': { where: 'Inside long content: FAQs, template and country lists, and after the short answer. Repeats', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-1': { where: 'Between content sections 1 and 2, and again after section 7', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-2': { where: 'Between content sections 2 and 3', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-3': { where: 'Between content sections 3 and 4', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-4': { where: 'Between content sections 4 and 5', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-5': { where: 'Between content sections 5 and 6', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'section-6': { where: 'Between content sections 6 and 7', size: '728×90 · mobile 300×250', shares: 'after-content' },
  'content-left': { where: 'Left of the page text, on wide screens. Repeats down the page', size: '160×600', shares: 'sidebar' },
  'content-right': { where: 'Right of the page text, on wide screens. Repeats down the page', size: '160×600', shares: 'sidebar' },
  'article-1': { where: 'In a guide, before the 2nd heading. Repeats every 3 headings', size: '300×250', shares: 'footer' },
  'article-2': { where: 'In a guide, before the 3rd heading. Repeats every 3 headings', size: '300×250', shares: 'footer' },
  'article-3': { where: 'In a guide, before the 4th heading. Repeats every 3 headings', size: '300×250', shares: 'footer' },
} as const;

export type AdPlaceName = keyof typeof AD_PLACES;
