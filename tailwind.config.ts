import type { Config } from 'tailwindcss';

// The neutral greys, cool with a touch of green (the name is from when they were
// Tailwind's stone). 500 is the lightest grey for body text on light surfaces:
// 4.6:1 on warm-50.
const warm = {
  50: '#f8f9f7',
  100: '#f1f3f0',
  200: '#e3e7e1',
  300: '#d0d6cd',
  400: '#a0a99c',
  500: '#6b7567',
  600: '#555e52',
  700: '#40473e',
  800: '#282d27',
  900: '#1a1e19',
  950: '#0c0f0c',
};

// `prose-warm`: the typography plugin's stone theme, on these greys.
const proseWarm = {
  '--tw-prose-body': warm[700],
  '--tw-prose-headings': warm[900],
  '--tw-prose-lead': warm[600],
  '--tw-prose-links': warm[900],
  '--tw-prose-bold': warm[900],
  '--tw-prose-counters': warm[500],
  '--tw-prose-bullets': warm[300],
  '--tw-prose-hr': warm[200],
  '--tw-prose-quotes': warm[900],
  '--tw-prose-quote-borders': warm[200],
  '--tw-prose-captions': warm[500],
  '--tw-prose-kbd': warm[900],
  '--tw-prose-kbd-shadows': 'rgb(26 30 25 / 10%)',
  '--tw-prose-code': warm[900],
  '--tw-prose-pre-code': warm[200],
  '--tw-prose-pre-bg': warm[800],
  '--tw-prose-th-borders': warm[300],
  '--tw-prose-td-borders': warm[200],
  '--tw-prose-invert-body': warm[300],
  '--tw-prose-invert-headings': '#fff',
  '--tw-prose-invert-lead': warm[400],
  '--tw-prose-invert-links': '#fff',
  '--tw-prose-invert-bold': '#fff',
  '--tw-prose-invert-counters': warm[400],
  '--tw-prose-invert-bullets': warm[600],
  '--tw-prose-invert-hr': warm[700],
  '--tw-prose-invert-quotes': warm[100],
  '--tw-prose-invert-quote-borders': warm[700],
  '--tw-prose-invert-captions': warm[400],
  '--tw-prose-invert-kbd': '#fff',
  '--tw-prose-invert-kbd-shadows': 'rgb(255 255 255 / 10%)',
  '--tw-prose-invert-code': '#fff',
  '--tw-prose-invert-pre-code': warm[300],
  '--tw-prose-invert-pre-bg': 'rgb(0 0 0 / 50%)',
  '--tw-prose-invert-th-borders': warm[600],
  '--tw-prose-invert-td-borders': warm[700],
};

const config: Config = {
  darkMode: 'class',
  // Scoped: a bare './**/*' glob would sweep node_modules on every build.
  content: [
    './index.html',
    './*.{ts,tsx}',
    './{components,data,hooks}/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '"Inter Fallback"', 'system-ui', 'sans-serif'],
        // --serif-fallback: the stand-in faces in styles.css, by text size.
        serif: ['Newsreader', 'var(--serif-fallback)', 'Georgia', 'serif'],
      },
      typography: {
        warm: { css: proseWarm },
      },
      colors: {
        // Sage green. On light surfaces links and body-size text take 700
        // (6.7:1 on warm-50); 600 is 4.9:1, for the hero headline and fills.
        // On dark surfaces, 400 (7.2:1 on warm-950).
        accent: {
          50: '#f1f7f3',
          100: '#dfeee5',
          200: '#c0dfcd',
          300: '#93c7a9',
          400: '#66ad87',
          500: '#45936d',
          600: '#337a59',
          700: '#276348',
          800: '#1f4f3a',
          900: '#1a4131',
        },
        // The share card's own palette (og-image-v4.png): the dark theme of the
        // home hero and the project covers.
        night: {
          950: '#0d1210',
          900: '#111815',
          800: '#1f2925',
          700: '#2c3833',
          600: '#43534c',
          500: '#5b6d65',
        },
        cream: {
          50: '#f1f5ef',
          100: '#e7eee3',
          300: '#c2ccbd',
          400: '#a7b3a1',
        },
        // The light green of the dark hero: its headline and graph nodes.
        mint: {
          400: '#8fd0ab',
          500: '#7dbb98',
        },
        warm,
      },
    },
  },
  // Typography is registered once via @plugin in styles.css.
  plugins: [],
};

export default config;
