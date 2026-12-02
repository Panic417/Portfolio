export const UbuntuFontStyles = {
  'BG Text-U': {
    fontWeight: 400,
    fontSize: 'clamp(44px, 9vw, 117px)',
    lineHeight: 1.15,
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'H1-U': {
    fontWeight: 400,
    fontSize: 'clamp(40px, 7vw, 64px)',
    lineHeight: 1.125,
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'H2-U': {
    fontWeight: 400,
    fontSize: '32px',
    lineHeight: '36px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'Button-U': {
    fontWeight: 400,
    fontSize: '20px',
    lineHeight: '24px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'Article-U': {
    fontWeight: 300,
    fontSize: '16px',
    lineHeight: '32px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'Paragraph-U': {
    fontWeight: 300,
    fontSize: '16px',
    lineHeight: '18px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'Label-U-M': {
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '16px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  'Label-U-L': {
    fontWeight: 300,
    fontSize: '14px',
    lineHeight: '16px',
    fontFamily: 'var(--font-ubuntu), Ubuntu, sans-serif'
  },
  body: {
    fontSize: '1rem',
    fontWeight: 400
  }
};

export const MonoFontStyles = {
  'Number-M': {
    fontWeight: 500,
    fontSize: 'clamp(32px, 4.5vw, 48px)',
    lineHeight: 1.3,
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'H2-M': {
    fontWeight: 500,
    fontSize: 'clamp(24px, 3.5vw, 32px)',
    lineHeight: 1.3,
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Logo-M': {
    fontWeight: 500,
    fontSize: 'clamp(24px, 3vw, 32px)',
    lineHeight: 1.3,
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Menu-M': {
    fontWeight: 400,
    fontSize: 'clamp(19px, 2.5vw, 24px)',
    lineHeight: 1.35,
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Media-M': {
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '20px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Paragraph-M': {
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: 1.6,
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Code-M': {
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: 1.55,
    fontFamily: '"IBM Plex Mono", monospace'
  }
};

export const FontStyles = { ...UbuntuFontStyles, ...MonoFontStyles };

export type FontStyleVariant = keyof typeof FontStyles;

export default FontStyles;
