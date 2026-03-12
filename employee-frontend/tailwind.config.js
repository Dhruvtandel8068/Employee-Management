/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe8ff",
          200: "#bfd5ff",
          300: "#93b8ff",
          400: "#5f92ff",
          500: "#356dff",
          600: "#1e54f0",
          700: "#1843db",
          800: "#1a3bb1",
          900: "#1d388b",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};