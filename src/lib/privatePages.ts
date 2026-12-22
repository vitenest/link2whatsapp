/**
 * Pages with passwords or client data. Ads and Tag Manager can run any code on
 * a page, so they never load here. Keep in step with PRIVATE_PAGES in next.config.ts.
 */
export const isPrivatePage = (path: string) => /^\/(admin|dashboard|login|register)(\/|$)/.test(path);
