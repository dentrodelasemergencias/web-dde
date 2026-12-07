import { defineConfig } from '@playwright/test';

// Las pruebas construyen la web incluyendo los borradores (BORRADORES=1) en una carpeta aparte
// y la sirven en el puerto 4330. Usan Microsoft Edge (canal msedge) para no descargar navegadores.
const astro = 'node node_modules/astro/bin/astro.mjs';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4330',
    channel: process.env.CI ? undefined : 'msedge',
  },
  projects: [
    { name: 'movil-390', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
    { name: 'escritorio-1440', use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: `${astro} build --outDir .test-dist && ${astro} preview --outDir .test-dist --port 4330 --host 127.0.0.1 --ignore-lock`,
    url: 'http://127.0.0.1:4330/',
    env: { BORRADORES: '1', ASTRO_TELEMETRY_DISABLED: '1' },
    reuseExistingServer: false,
    timeout: 480_000,
  },
});
