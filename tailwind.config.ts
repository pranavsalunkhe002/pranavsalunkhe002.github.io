import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#0b1020', panel: '#111a2e', accent: '#8b9cff', mint: '#72e0c0' } } },
  plugins: [],
};
export default config;
