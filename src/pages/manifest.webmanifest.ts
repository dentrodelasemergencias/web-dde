import sitio from '../data/sitio.json';
import { url } from '../lib/util';

export function GET() {
  const manifest = {
    name: sitio.nombre,
    short_name: sitio.siglas,
    description: sitio.descripcion,
    lang: 'es-ES',
    start_url: url('/'),
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#0042C4',
    icons: [
      { src: url('/iconos/DDE_isotipo_192.png'), sizes: '192x192', type: 'image/png' },
      { src: url('/iconos/DDE_isotipo_512.png'), sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
}
