// Feuille compilée : `npm run css` après tout ajout de classe (HTML ou JS), puis commiter tailwind.css.
module.exports = {
  content: ['./*.html', './main.js', './cart.js'],
  theme: {
    extend: {
      colors: {
        noir: '#0d0d0d',
        'noir-light': '#1a1a1a',
        creme: '#f5ede0',
        'creme-dark': '#e8dcc8',
        dore: '#c9a96e',
        'dore-light': '#e0c68a',
        'dore-dark': '#a88b52',
        'dore-encre': '#7a6031', // doré lisible en texte sur crème (contraste ≥ 4,5)
        chocolat: '#3c2415',
        rose: '#d4a0a0',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        script: ['Caveat', 'cursive'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
};
