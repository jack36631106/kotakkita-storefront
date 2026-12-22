/** Build: npx tailwindcss@3 -i assets/tailwind.src.css -o assets/tailwind.css --minify */
module.exports = {
  content: ["./*.html", "./assets/app.js", "./assets/pages/*.js"],
  theme: {
    extend: {
      colors: { ink: "#14202f", paper: "#f3efe8", cream: "#fbf8f3", mist: "#e7ecf1", navy: "#0f1d33", navy2: "#1a2c4a", kraft: "#c8a27c", kraftlt: "#efe4d6", kraftdk: "#7d5a40", gold: "#d9b98f", mat: "#0f1d33", sage: "#0f1d33", sagelt: "#e7ecf1", taupe: "#c8a27c", leaf: "#3f6b52", stamp: "#0f1d33" },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"]
      }
    }
  }
};
