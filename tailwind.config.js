// Para gerar styles.css depois de mudar classes no HTML ou no JS:
//   npx tailwindcss@3.4.17 -i src/estilo.css -o styles.css --minify
module.exports = {
  content: ['./*.html', './main.js', './demo.js', './assistente.js', '!./alidade_*.html'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8F7F4', stone: '#EFECE6', hairline: '#E6E3DC', ink: '#161918', muted: '#5B615E',
        mineral: '#141817', pine: '#1E443B', pineHover: '#16352E', brass: '#9E8256',
        brassInk: '#7C633B', // latão escurecido: legível em texto pequeno sobre fundo claro
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Serifa reserva"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Sans reserva"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', 'monospace'],
      },
    },
  },
};
