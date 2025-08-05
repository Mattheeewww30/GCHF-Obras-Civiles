// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx,vue}', // Escanea HTML, JS, TS, JSX, TSX, Vue en la carpeta src
    './public/**/*.html',                 // Escanea archivos HTML en la carpeta public (si los tienes allí)
    './*.html', 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}