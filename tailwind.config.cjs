/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A1A1A", // Charcoal Black
                secondary: "#D4A574", // Premium Gold
                accent: "#F4F4F4", // Off White
                "gold-light": "#E5C59E",
                "dark-gray": "#333333",
            },
            fontFamily: {
                heading: ['"Playfair Display"', 'serif'],
                body: ['"Inter"', 'sans-serif'],
            },
            backgroundImage: {
                'hero-pattern': "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop')",
            }
        },
    },
    plugins: [],
}
