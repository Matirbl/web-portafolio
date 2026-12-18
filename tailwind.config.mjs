/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        palette: {
          darkest: '#0A1A2F',   // Azul marino profundo (Fondo principal)
          navy: '#1B3355',      // Azul pizarra intenso (Cards y superficies elevadas)
          steel: '#4B6177',     // Azul acero (Bordes, acentos, badges)
          silver: '#CBD5E1',    // Gris plata frío de alto contraste (Texto secundario legible)
          muted: '#9FB0C2',     // Gris azulado suave (Metadatos e índices)
          ice: '#E6ECEF',       // Blanco hielo (Texto principal y títulos)
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      boxShadow: {
        glow: '0 0 35px -5px rgba(75, 97, 119, 0.35)',
        'glow-strong': '0 10px 40px -10px rgba(230, 236, 239, 0.18)',
      },
    },
  },
  plugins: [],
};
