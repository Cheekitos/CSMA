/** @type {import('tailwindcss').Config} */
module.exports = {
  // Everything that can contain Tailwind class names: pages, layouts, includes,
  // mod pages (Markdown with inline HTML) and JS that adds/removes classes at runtime.
  content: [
    './*.html',
    './_layouts/**/*.html',
    './_includes/**/*.html',
    './_mods/**/*.md',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
