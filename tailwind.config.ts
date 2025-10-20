
import type { Config } from "tailwindcss"
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#8B73FF", // Morado claro
          dark: "#1E117C"     // Azul oscuro
        }
      },
      borderRadius: { "2xl": "1rem" }
    }
  },
  plugins: []
}
export default config
