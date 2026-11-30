import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rolldownOptions: {
      output: { comments: { legal: true } },
      input: ['index.html', 'review/index.html', 'library/index.html', 'engine/index.html', 'talk/index.html', 'talk/staging/index.html', 'talk/m5a/index.html', 'talk/m5b/index.html', 'talk/m5c/index.html', 'talk/m5d/index.html', 'talk/m5e/index.html', 'talk/m5f/index.html', 'talk/m5g/index.html', 'talk/m5h/index.html', 'talk/m6a/index.html', 'talk/m6b/index.html', 'talk/m6c/index.html', 'talk/m6d/index.html', 'talk/m6e/index.html', 'talk/m6f/index.html', 'talk/m6g/index.html', 'talk/m7/index.html'],
    },
  },
});
