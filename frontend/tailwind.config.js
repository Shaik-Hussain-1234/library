/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: 'rgb(var(--background))',
                sidebar: 'rgb(var(--background) / 0.8)',
                accent: {
                    light: '#818cf8',
                    DEFAULT: 'rgb(var(--accent-rgb, 99 102 241))',
                    dark: '#4f46e5',
                    glow: 'rgb(var(--accent-rgb, 99 102 241) / 0.15)',
                },
                rose: {
                    500: '#f43f5e',
                    600: '#e11d48',
                },
                emerald: {
                    400: '#34d399',
                    500: '#10b981',
                },
                surface: {
                    light: 'rgb(var(--surface) / 0.6)',
                    DEFAULT: 'rgb(var(--surface))',
                    dark: 'rgb(var(--surface) / 0.9)',
                }
            },
            borderRadius: {
                '3xl': '1.5rem',
                '4xl': '2rem',
                '5xl': '3rem',
            },
            animation: {
                'fade-in': 'fadeIn 0.7s ease-out forwards',
                'slide-in': 'slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
                'mesh': 'mesh 15s ease infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideIn: {
                    '0%': { transform: 'translateX(-100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                mesh: {
                    '0%, 100%': { 'background-position': '0% 50%' },
                    '50%': { 'background-position': '100% 50%' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            backgroundImage: {
                'mesh-gradient': 'radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(79, 70, 229, 0.1) 0px, transparent 50%), radial-gradient(at 50% 0%, rgba(129, 140, 248, 0.05) 0px, transparent 50%)',
                'glass-glow': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
            }
        },
    },
    plugins: [],
}
