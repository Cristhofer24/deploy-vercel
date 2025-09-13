/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        vibrantBlue: '#2A68F4',
        greenSpark: '#82C341',
        purpleEssence: '#9500DE',
        quantumGrey: '#e5e5e5',
        pixelBlack: '#333333',
        cincWhite:'#FAFBFD'
      },
    },
  },
  plugins: [],
}

