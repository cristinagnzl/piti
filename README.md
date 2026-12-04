# Piti

App personal (PWA) para dejar los porros y el tabaco de liar. Next.js (App Router) + TypeScript, exportada como sitio estático.

- Todo se guarda en el móvil (`localStorage`), con exportar / importar copia en JSON.
- Funciona sin conexión: `scripts/sw.mjs` genera `out/sw.js` tras el build.
- Diseños de referencia: carpeta `piti-claude-code/pantallas` (fuera del repo).

```bash
npm install
npm run dev     # desarrollo
npm run build   # genera out/ (lo que publica Vercel)
```

En Vercel: framework Next.js, sin variables de entorno.
