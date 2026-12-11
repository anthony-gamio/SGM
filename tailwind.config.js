/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pergamino dorado suave (inspirado en el fondo amarillo cálido del logo oficial, muy legible)
        ivory: {
          DEFAULT: '#FAF0CF',
          warm: '#F2E0A8',
          card: '#FFFDF7',
          border: '#D8BE82',
        },
        // Azul mariano estructural ("líneas medio azules" y contraste sobrio)
        marian: {
          DEFAULT: '#1E4471',
          dark: '#142F50',
          light: '#29588F',
          soft: '#E9F0F8',
        },
        // Naranja oscuro / Terracota litúrgico (manto de San Gregorio Magno y ladrillo del templo)
        burgundy: {
          DEFAULT: '#B8451A',
          dark: '#943411',
          soft: '#FCEEE6',
        },
        // Oro papal / Amarillo dorado parroquial
        gold: {
          DEFAULT: '#E5A823',
          dark: '#8F6005',
          soft: '#FEF4D1',
        },
        // Verde oliva para estado abierto y WhatsApp
        olive: {
          DEFAULT: '#2E6F4E',
          dark: '#22543B',
          soft: '#E9F4EE',
        },
        // Carbón cálido de alto contraste para lectura nítida sobre fondo crema-amarillo
        charcoal: {
          DEFAULT: '#241D17',
          muted: '#574C41',
          subtle: '#7D7061',
        },
      },
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 10px 32px -6px rgba(148, 52, 17, 0.10), 0 3px 10px -2px rgba(30, 68, 113, 0.07)',
        card: '0 4px 20px -4px rgba(120, 82, 20, 0.09)',
      },
    },
  },
  plugins: [],
};
