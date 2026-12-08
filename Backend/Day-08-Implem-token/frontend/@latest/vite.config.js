import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000", //अब इसका मतलब यह है कि हमारा
        // जितना भी API call, जो कि /api से होगा, वह Vite के development server
        // / पर forward कर दी जाएगी, localhost:3000 पर। iss se COR error nhhi aati hai
        
        changeOrigin: true,
      },
    },
  },
});
