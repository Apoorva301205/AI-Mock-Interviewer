/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',      // Look for Tailwind classes in the 'pages' directory
    './components/**/*.{js,ts,jsx,tsx}', // Look for Tailwind classes in the 'components' directory
    './layouts/**/*.{js,ts,jsx,tsx}',    // Optional: Look for Tailwind classes in the 'layouts' directory
    './app/**/*.{js,ts,jsx,tsx}',        // Optional: Look for Tailwind classes in the 'app' directory (if you're using Next.js 13+)
  ],
  theme: {
    extend: {
      colors:{
        primary: '#1ca9c9',    
        secondary: '#e7e9ec',
      
      },
      
    },
  },
  plugins: [],
}


