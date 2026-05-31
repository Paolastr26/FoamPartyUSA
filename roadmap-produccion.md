# Roadmap de produccion - Foam Party Pittsburgh

## Objetivo

Llevar la pagina a un nivel listo para produccion: rapida, estable, clara para el cliente, conectada a HubSpot, sin rastros de plantilla, y lista para publicarse en Cloudflare Pages con dominio propio.

## Estado base

- Framework: Vite + React + TypeScript + Tailwind CSS.
- Hosting planeado: Cloudflare Pages.
- CRM y formularios: HubSpot.
- Sitio actual: landing page con hero, galeria, videos, FAQ, formulario de cotizacion, suscripcion, contacto directo, partners, privacidad y mini chatbot visual.
- Ultima verificacion conocida: `typecheck`, `lint` y `build` pasan. `npm audit --omit=dev` no reporta vulnerabilidades de produccion.

## Fase 1 - Preparar deploy en Cloudflare

Prioridad: alta.

- Configurar Cloudflare Pages:
  - Build command: `npm run build`
  - Output directory: `dist`
  - Branch principal: `main`
- Agregar fallback SPA para que `/privacy` no falle al entrar directo:
  - Crear `public/_redirects`
  - Contenido recomendado:
    ```txt
    /* /index.html 200
    ```
- Conectar dominio principal y revisar:
  - SSL activo.
  - Redireccion entre `www` y dominio raiz, segun lo que quiera el cliente.
  - URLs directas funcionando: `/`, `/privacy`, `/#book`, `/#contact`, `/#videos`.

## Fase 2 - Optimizar imagenes y videos

Prioridad: alta.

- Mantener el hero como esta visualmente, pero optimizar su carga.
- En la seccion de videos:
  - Mantener solo el video principal con autoplay.
  - Los videos secundarios deberian cargar con poster y reproducirse cuando el usuario interactue o cuando entren de forma controlada en pantalla.
  - Evitar que 4 o mas videos se reproduzcan a la vez.
- Crear posters livianos para cada video.
- Mantener `foamWaveVideo` porque se usara mas adelante.
- Revisar la galeria:
  - Mantener imagenes optimizadas en `src/assets/img/web`.
  - Considerar versiones WebP o AVIF si Cloudflare no transforma imagenes automaticamente.
  - Definir dimensiones estables para evitar saltos visuales.
- Separar originales pesados:
  - Los archivos `.HEIC`, `.MOV` y JPG originales deben moverse fuera del repo o a una carpeta de respaldo no versionada.
  - Dejar en Git solo assets realmente usados por la pagina.
  - Agregar reglas a `.gitignore` para evitar subir nuevos originales por accidente.

## Fase 3 - Cerrar vulnerabilidades de tooling

Prioridad: alta.

- Ejecutar actualizacion segura de dependencias de desarrollo.
- Comandos recomendados:
  ```bash
  npm audit
  npm audit fix
  npm run typecheck
  npm run lint
  npm run build
  ```
- Revisar especialmente:
  - Vite / esbuild
  - Rollup
  - PostCSS
  - ESLint
  - glob / minimatch / picomatch
- Confirmar despues:
  - `npm audit --omit=dev` debe seguir en cero.
  - El build debe seguir generando `dist` correctamente.

## Fase 4 - Fortalecer formularios y HubSpot

Prioridad: alta.

- Confirmar en HubSpot que:
  - El formulario de cotizacion crea lead/contacto de tipo cotizacion.
  - El formulario de suscripcion crea contacto como suscriptor/promociones.
  - La lista activa de suscriptores se llena sola.
  - Las notificaciones inmediatas de cotizacion llegan al correo correcto.
- Validar que los campos del formulario local coincidan con propiedades reales de HubSpot.
- Mantener fallback por correo en cotizacion si HubSpot falla.
- Mejorar mensajes de error para el usuario sin mostrar detalles tecnicos.
- Confirmar con el cliente si el boton de contacto directo debe ser llamada o WhatsApp.
- Mantener precios fuera del chatbot y de la pagina, segun la decision actual.

## Fase 5 - Accesibilidad y UX

Prioridad: media.

- Revisar teclado:
  - Abrir/cerrar menu mobile.
  - Abrir/cerrar chatbot.
  - Navegar formularios.
  - Llegar a botones principales sin bloqueo.
- Revisar focus visible en botones, inputs y enlaces.
- Revisar contraste en hero, botones y cards oscuras.
- Persistir idioma seleccionado con `localStorage` si el cliente quiere que el sitio recuerde EN/ES.
- Revisar `prefers-reduced-motion`:
  - Splash intro.
  - Marquee.
  - Animaciones de cards.
  - Chatbot.
- Confirmar que la animacion inicial del pinguino no se repita de forma molesta en cada navegacion si el usuario vuelve al home.

## Fase 6 - QA antes de entrega

Prioridad: alta.

- Ejecutar:
  ```bash
  npm run typecheck
  npm run lint
  npm run build
  npm audit --omit=dev
  ```
- Revisar en navegador:
  - Desktop grande.
  - Laptop.
  - Tablet.
  - Mobile pequeno.
- Probar flujos reales:
  - Cotizacion llega a HubSpot.
  - Suscripcion llega a HubSpot.
  - Contacto directo abre llamada o WhatsApp.
  - Enlaces de redes abren correctamente.
  - Privacy Policy abre directo y desde el footer.
  - Social preview usa la imagen correcta.
- Medir:
  - Lighthouse mobile.
  - Peso total de assets.
  - Tiempo hasta ver hero.
  - Tiempo hasta poder interactuar.

## Fase 7 - Handoff al cliente

Prioridad: media.

- Explicar al cliente el flujo nuevo:
  - La pagina ya no depende de que el cliente copie eventos manualmente en GoDaddy.
  - Las personas que cotizan entran como leads/contactos en HubSpot.
  - Las personas que se suscriben entran a una lista para promociones y eventos.
  - El cliente puede mandar correos a la lista sin escribir uno por uno.
- Entregar guia corta:
  - Como ver cotizaciones.
  - Como ver suscriptores.
  - Como responder leads.
  - Como mandar promociones/eventos.
  - Como cambiar telefono, correo o links sociales.
- Documentar accesos:
  - Cloudflare.
  - GitHub.
  - HubSpot.
  - Dominio/DNS.

## Fase 8 - Mejoras futuras

Prioridad: baja.

- Analytics con consentimiento si el cliente quiere medir conversiones.
- Chatbot real conectado a una bandeja o CRM.
- Campanas de email desde HubSpot.
- Pagina de eventos o calendario si el cliente quiere publicar fechas publicas.
- CMS simple para editar contenido sin tocar codigo.
- Automatizaciones de follow-up para leads que piden cotizacion.

