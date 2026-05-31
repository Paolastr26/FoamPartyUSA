# Cloudflare Pages Migration — Foam Party Pittsburgh

## 1. Build

```txt
Build command: npm run build
Output directory: dist
Branch: main
```

## 2. SPA fallback

La aplicación usa rutas internas de una SPA. Para evitar 404 al entrar directo a rutas como `/privacy`, debe existir fallback hacia `index.html`.

El proyecto ya incluye:

```txt
public/_redirects
```

con:

```txt
/* /index.html 200
```

En Cloudflare Pages, confirmar que el archivo queda publicado en `dist/_redirects` después del build.

## 3. Rutas que deben probarse

```txt
/
/privacy
/#book
/#contact
/#videos
/#setup-requirements
```

## 4. Dominio

El dominio actual sigue en GoDaddy hasta que el cliente apruebe el preview.

Cuando el cliente apruebe:

1. Configurar el proyecto en Cloudflare Pages.
2. Revisar DNS del dominio.
3. Revisar SSL activo.
4. Decidir redirect principal entre root y `www`.
5. Probar rutas internas antes de mover tráfico final.

No cambiar el dominio antes de aprobación del cliente.

## 5. Checklist final

- [ ] Build en Cloudflare Pages pasa.
- [ ] `dist` contiene `_redirects`.
- [ ] `/privacy` abre directo sin 404.
- [ ] Anchors principales funcionan.
- [ ] DNS revisado.
- [ ] SSL activo.
- [ ] Redirect root/www decidido.
- [ ] Cliente aprobó preview antes del cambio final.
