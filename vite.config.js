import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// เปลี่ยน 'my-profile-app' เป็นชื่อ Repo ที่คุณตั้งใน GitHub
export default defineConfig({
  plugins: [react()],
  base: '/my-profile-app/', 
})