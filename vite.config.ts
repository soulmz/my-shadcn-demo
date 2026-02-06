import path from 'path'
import { defineConfig } from 'vite'
// React SWC 插件
import react from '@vitejs/plugin-react-swc'
// Tailwind CSS 插件
import tailwindcss from '@tailwindcss/vite'
// 路由插件
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // tanStack Router 插件
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

