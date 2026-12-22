/**
 * AD CONFIGURATION - this file replaces the old admin panel.
 *
 * Paste the code from your ad network between the backticks, commit and deploy.
 * - desktop: shown on screens 768px and wider
 * - mobile:  shown on smaller screens
 * An empty value falls back to whatever was saved in the database by the old
 * admin panel, so existing ads keep working. Set `enabled: false` to switch a
 * position off completely.
 */
export type AdSlotName =
  | 'top'
  | 'left'
  | 'right'
  | 'result'
  | 'section'
  | 'bottom'
  | 'anchor';

export interface AdConfig {
  enabled: boolean;
  desktop: string;
  mobile: string;
}

export const adConfig: Record<AdSlotName, AdConfig> = {
  // 728x90 desktop, 300x250 mobile. Above the tool.
  top: { enabled: true, desktop: ``, mobile: `` },

  // 160x600, desktop screens 1280px and wider. Beside the tool.
  left: { enabled: true, desktop: ``, mobile: `` },
  right: { enabled: true, desktop: ``, mobile: `` },

  // 728x90 / 300x250. Between the form and the generated link: visitors scroll
  // past it on the way to their result. Falls back to the "section" ad.
  result: { enabled: true, desktop: ``, mobile: `` },

  // 728x90 / 300x250. Repeated between content sections.
  section: { enabled: true, desktop: ``, mobile: `` },

  // 728x90 / 300x250. Under the tool.
  bottom: { enabled: true, desktop: ``, mobile: `` },

  // 728x90 / 320x50. Sticks to the bottom of the screen, with a close button.
  anchor: { enabled: true, desktop: ``, mobile: `` },
};
