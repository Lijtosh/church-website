/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cfh-dark': '#1F2937',    /* Deep Navy/Dark Gray (Body/Footer) */
                'cfh-dark-lighter': '#2c3a4d', /* For card backgrounds/forms */
                'cfh-green': '#4CAF50',   /* Primary Green (Accents/Icons/Hover) */
                'cfh-green-hover': '#45a049',
                'cfh-gold': '#FFC107',    /* Accent Gold (Primary CTA/Focus Ring) */
                'cfh-gold-hover': '#e0a800',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
