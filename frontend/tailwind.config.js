/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    hoverOnlyWhenSupported: true,
    respectDefaultRingColorOpacity: true,
    disableColorOpacityUtilitiesByDefault: true,
    DEFAULT_SHADES: false,
  },
  content: [
    // Ensure these paths correctly point to where you use Tailwind
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}", 
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",   
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {},
  },
  // Make absolutely sure this line is here and correct
  plugins: [
    require('@tailwindcss/typography'), 
  ],
}