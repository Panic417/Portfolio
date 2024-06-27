import '@fontsource/ibm-plex-mono';

export const UbuntuFontStyles = {
  'BG Text-U': {
    fontWeight: 'regular',
    fontSize: '117px',
    lineHeight: '134px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'H1-U': {
    fontWeight: 'regular',
    fontSize: '64px',
    lineHeight: '72px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'H2-U': {
    fontWeight: 'regular',
    fontSize: '32px',
    lineHeight: '36px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'Button-U': {
    fontWeight: 'regular',
    fontSize: '20px',
    lineHeight: '24px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'Article-U': {
    fontWeight: 'light',
    fontSize: '16px',
    lineHeight: '32px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'Paragraph-U': {
    fontWeight: 'light',
    fontSize: '16px',
    lineHeight: '18px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'Label-U-M': {
    fontWeight: 'medium',
    fontSize: '14px',
    lineHeight: '16px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  'Label-U-L': {
    fontWeight: 'light',
    fontSize: '14px',
    lineHeight: '16px',
    fontFamily: 'Ubuntu, sans-serif'
  },
  body: {
    fontSize: '1rem',
    fontWeight: 'normal'
  }
};

export const MonoFontStyles = {
  'Number-M': {
    fontWeight: 'medium',
    fontSize: '48px',
    lineHeight: '62px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'H2-M': {
    fontWeight: 'medium',
    fontSize: '32px',
    lineHeight: '42px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Logo-M': {
    fontWeight: 'medium',
    fontSize: '32px',
    lineHeight: '42px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Menu-M': {
    fontWeight: 'regular',
    fontSize: '24px',
    lineHeight: '32px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Media-M': {
    fontWeight: 'regular',
    fontSize: '16px',
    lineHeight: '20px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Paragraph-M': {
    fontWeight: 'regular',
    fontSize: '16px',
    lineHeight: '20px',
    fontFamily: '"IBM Plex Mono", monospace'
  },
  'Code-M': {
    fontWeight: 'regular',
    fontSize: '14px',
    lineHeight: '18px',
    fontFamily: '"IBM Plex Mono", monospace'
  }
};

export const FontStyles = { ...UbuntuFontStyles, ...MonoFontStyles };

export type FontStyleVariant = keyof typeof FontStyles;

export default FontStyles;
