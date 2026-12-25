import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base — имя репозитория, так приложение открывается по адресу dmitrylu4.github.io/kopitron/
export default defineConfig({
  base: '/kopitron/',
  plugins: [react()],
})
