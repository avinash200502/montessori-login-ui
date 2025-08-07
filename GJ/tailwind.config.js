// tailwind.config.js for Tailwind CSS v4
import { colors } from './src/styles/colors.jsx';
import { typography } from './src/styles/typography.jsx';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: { ...colors },
      fontFamily: { ...typography.fontFamily },
      fontSize: { ...typography.fontSize },
    },
  },
  plugins: [],
}
