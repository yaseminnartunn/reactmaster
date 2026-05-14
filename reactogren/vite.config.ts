import path from 'node:path'
import os from 'node:os'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** OneDrive sık `EPERM` / `rmdir` hatalarına yol açar; önbelleği yerel diske al. */
const viteCacheDir =
  process.platform === 'win32' && process.env.LOCALAPPDATA
    ? path.join(process.env.LOCALAPPDATA, 'reactogren-vite-cache')
    : path.join(os.tmpdir(), 'reactogren-vite-cache')

// https://vite.dev/config/
export default defineConfig({
  cacheDir: viteCacheDir,
  plugins: [react()],
})