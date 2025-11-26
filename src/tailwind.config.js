// tailwind.config.js

module.exports = {
  // Tailwind'e hangi dosyaları tarayacağını söylüyoruz
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      // Özel fontları (Playfair Display) buraya ekleyeceksin
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'], 
      },
      // Özel renk paletlerini (Sage Green) buraya ekleyebilirsin
      colors: {
         // Eğer Hero'daki #bccbc7 rengini kolay kullanmak istersen:
         'sage-hero': '#bccbc7',
      }
    },
  },
  plugins: [],
}