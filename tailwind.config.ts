import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0f172a", // Slate 900
                foreground: "#f8fafc", // Slate 50
                primary: {
                    DEFAULT: "#2563EB", // Electric Blue
                    foreground: "#ffffff",
                },
                accent: {
                    blue: "#2563EB",
                    slate: "#374151", // Slate 700 (Visual Direction)
                },
                border: "rgba(255,255,255,0.1)",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["JetBrains Mono", "Roboto Mono", "monospace"], // Tech Industrial Typography
            },
        },
    },
    plugins: [],
}

export default config