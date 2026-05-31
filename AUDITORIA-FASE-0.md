# Auditoría Fase 0 — Foam Party Pittsburgh

## 1. Estado Git
* Branch: `final-production-pass`
* Último commit: `c35f768 Save stable baseline before final content pass`
* Cambios sin commit: no hay cambios tracked pendientes antes de crear esta auditoría.
* Recomendación baseline: el baseline ya está creado con el commit `c35f768` y el tag `pre-final-production-pass`. Es un buen punto de regreso antes de empezar la última fase de producción.

## 2. Estado técnico
| Comando | Resultado | Warnings | Bloquea siguiente fase |
| ------- | --------- | -------- | ---------------------- |
| `npm run typecheck` | Pasa | Ninguno relevante | No |
| `npm run lint` | Pasa | Warning conocido en `src/context/LanguageContext.tsx` por exportar componente y hook en el mismo archivo | No |
| `npm run build` | Pasa y genera `dist` correctamente | Browserslist/caniuse-lite desactualizado, no bloqueante | No |
| `npm audit --omit=dev` | Pasa | `0 vulnerabilities` en dependencias de producción | No |

## 3. Arquitectura actual confirmada

### Formularios
El proyecto usa HubSpot de forma directa mediante `src/utils/hubspotForms.ts`. El formulario de cotización está en `src/components/BookingForm.tsx` y el de suscripción está en `src/components/EmailSubscribe.tsx`.

La cotización tiene fallback por `mailto:` si falla HubSpot. La suscripción no usa `mailto:` como flujo principal. No encontré uso real de EmailJS en el código actual.

### Datos centralizados
`src/data/site.ts` centraliza nombre, teléfono, email, WhatsApp y redes sociales. El teléfono está correcto según los datos actuales del negocio, pero hay datos pendientes de alinear: email oficial, Facebook, TikTok, YouTube y Google Reviews.

`src/data/hubspot.ts` centraliza `portalId`, `region`, `promoFormId` y `quoteFormId`, con soporte para variables `VITE_HUBSPOT_*`.

### Idiomas
El sitio usa `src/translations.ts` y `src/context/LanguageContext.tsx`. El idioma inicial es inglés. No hay persistencia en `localStorage`, así que al recargar la página vuelve al idioma por defecto.

Hay algunos textos visibles hardcodeados en componentes, especialmente en `Hero.tsx`, y también valores viejos dentro de traducciones que no deben confundirse con los datos centralizados.

### Galería
La galería vive en `src/components/PhotoMarquee.tsx` y toma imágenes desde `src/data/media.ts`. Funciona como marquee automático con imágenes optimizadas en `src/assets/img/web`.

No hay controles manuales, lightbox, swipe, flechas ni navegación por teclado propia de galería. Actualmente se siente visualmente viva, pero todavía no es una galería interactiva avanzada.

### Videos
La sección vive en `src/components/VideoSection.tsx` y usa videos definidos en `src/data/media.ts`. El video principal mantiene autoplay controlado por visibilidad. Los videos secundarios no se reproducen todos al mismo tiempo y usan `preload="none"`.

`foamWaveVideo` sigue importado y registrado en `videoClips` para uso futuro, aunque no esté visible como parte principal de la sección actual.

### Rutas y deploy
La ruta `/privacy` se maneja manualmente en `src/App.tsx` leyendo `window.location.pathname`. Para Netlify existe `public/_redirects` con:

```txt
/* /index.html 200
```

Esto evita 404 al entrar directo a rutas internas como `/privacy` en deploy SPA.

## 4. Contradicciones encontradas

* EmailJS vs HubSpot: el código actual usa HubSpot, pero `context.md` todavía menciona EmailJS, variables `VITE_EMAILJS_*` y conexión pendiente con EmailJS/backend. Esa documentación está desactualizada frente al código real.
* contexto viejo vs código actual: `context.md` describe partes del proyecto que ya cambiaron, especialmente formularios y estado de integración. No debe usarse como fuente única para producción hasta actualizarlo.
* Datos oficiales vs `site.ts`: el teléfono coincide, pero el email, Facebook y TikTok no coinciden con los datos oficiales indicados. También faltan YouTube y Google Reviews.
* Traducciones vs datos centralizados: `src/translations.ts` todavía contiene valores viejos como `(412) 555-FOAM` y `hello@foampartypgh.com`. Aunque no sean necesariamente usados como fuente principal, pueden causar confusión.
* Documentación de migración: no encontré archivos `HUBSPOT-MIGRATION.md` ni `CLOUDFLARE-MIGRATION.md` en el proyecto.

## 5. Archivos relevantes encontrados

| Archivo | Existe | Función actual | Observaciones |
| ------- | ------ | -------------- | ------------- |
| `src/App.tsx` | Sí | Orquesta landing y ruta `/privacy` | Ruteo manual, suficiente para SPA simple |
| `src/data/site.ts` | Sí | Datos del negocio y enlaces principales | Requiere alinear datos oficiales |
| `src/data/hubspot.ts` | Sí | Configuración de formularios HubSpot | Tiene fallbacks locales y soporte env |
| `src/utils/hubspotForms.ts` | Sí | Envía formularios a HubSpot Forms API | Implementación clara y centralizada |
| `src/components/BookingForm.tsx` | Sí | Formulario de cotización | HubSpot principal, `mailto:` fallback |
| `src/components/EmailSubscribe.tsx` | Sí | Formulario de suscripción | HubSpot principal |
| `src/components/FoamChatbot.tsx` | Sí | Mini chatbot visual con pingüino | Conserva WhatsApp dentro del chatbot |
| `src/components/VideoSection.tsx` | Sí | Sección de videos | Carga optimizada, secundarios no autoplay masivo |
| `src/components/PhotoMarquee.tsx` | Sí | Galería tipo marquee | Visual, no interactiva avanzada |
| `src/components/Navbar.tsx` | Sí | Navegación desktop/mobile | Menú mobile y accesibilidad básica trabajados |
| `src/components/Footer.tsx` | Sí | Footer, contacto, redes y privacy | Usa datos centralizados parcialmente |
| `src/components/PrivacyPolicy.tsx` | Sí | Página de privacidad | Depende de traducciones |
| `src/translations.ts` | Sí | Textos EN/ES | Contiene datos viejos que deben limpiarse |
| `public/_redirects` | Sí | Rewrite SPA para Netlify | Correcto para evitar 404 |
| `context.md` | Sí | Contexto del proyecto | Desactualizado respecto a HubSpot |
| `design.md` | Sí | Guía visual del proyecto | Útil como referencia de diseño |
| `HUBSPOT-MIGRATION.md` | No | No existe | Pendiente si se quiere documentación operativa |
| `CLOUDFLARE-MIGRATION.md` | No | No existe | Pendiente para migración DNS/deploy |

## 6. Problemas detectados por prioridad

### Alta
* `src/data/site.ts` no está completamente alineado con los datos oficiales del negocio. Esto afecta email, Facebook, TikTok y falta de YouTube/Google Reviews.
* `context.md` contradice el estado real de formularios al mencionar EmailJS. Esto puede causar decisiones incorrectas en producción.
* No existen documentos específicos de migración para HubSpot y Cloudflare, aunque el proyecto los necesita para cierre profesional.

### Media
* La galería es visual, pero no tiene controles manuales, lightbox ni experiencia interactiva completa.
* La sección de videos está optimizada, pero todavía no es una experiencia tipo carousel con control total del usuario.
* El idioma no persiste después de recargar la página.
* Hay textos visibles hardcodeados en componentes que deberían pasar por traducciones.
* `src/translations.ts` conserva datos viejos de contacto.
* Google Reviews todavía no está integrado; las reseñas actuales son estáticas.

### Baja
* `npm run lint` mantiene el warning conocido de Fast Refresh en `LanguageContext.tsx`.
* Hay assets originales pesados en el filesystem local, aunque están ignorados por Git.
* Algunos enlaces externos, como partner DRC, están hardcodeados y podrían centralizarse si crece el proyecto.

## 7. Mapa de modificaciones recomendado

| Archivo | Cambio recomendado | Riesgo | Fase sugerida |
| ------- | ------------------ | ------ | ------------- |
| `src/data/site.ts` | Actualizar email, Facebook, TikTok, agregar YouTube y Google Reviews | Bajo | Fase 1 |
| `src/translations.ts` | Eliminar datos viejos de contacto y mover textos hardcodeados a traducciones | Medio | Fase 1 |
| `context.md` | Reescribir estado real del proyecto: HubSpot, Netlify, Cloudflare, formularios actuales | Bajo | Fase 1 |
| `HUBSPOT-MIGRATION.md` | Crear guía operativa para formularios, listas y flujo de trabajo | Bajo | Fase 1 |
| `CLOUDFLARE-MIGRATION.md` | Crear guía de DNS, dominio, SSL y deploy | Bajo | Fase 1 |
| `src/context/LanguageContext.tsx` | Separar hook/context o ajustar exports para quitar warning | Bajo | Fase 2 |
| `src/context/LanguageContext.tsx` | Persistir idioma en `localStorage` | Bajo | Fase 2 |
| `src/components/PhotoMarquee.tsx` | Añadir controles o lightbox sin rediseñar la sección | Medio | Fase 2 |
| `src/components/VideoSection.tsx` | Convertir secundarios en carousel controlado si se desea | Medio | Fase 2 |
| `src/components/Testimonials.tsx` | Integrar reseñas reales seleccionadas o link oficial a Google Reviews | Medio | Fase 2 |
| `src/assets/img` | Separar originales locales a `raw-assets/` fuera del flujo de producción | Bajo | Fase 3 |

## 8. Estado de galería
La galería usa imágenes optimizadas desde `src/assets/img/web` mediante `media.gallery`. Está implementada como doble fila animada tipo marquee, con `loading="lazy"` y pausa visual al hover.

Estado actual: funcional y atractiva para landing.

Limitación actual: no permite abrir fotos, navegar manualmente, pausar desde botón, usar flechas ni hacer swipe controlado. Para producción básica no bloquea, pero para una experiencia más premium conviene mejorarla.

## 9. Estado de videos
La sección mantiene un video principal con autoplay y videos secundarios controlados para evitar que varios reproduzcan al mismo tiempo, especialmente en mobile. Los secundarios usan `preload="none"` y posters cuando están disponibles.

Estado actual: buena base de rendimiento.

Pendiente: definir videos finales, crear posters consistentes, revisar encuadres mobile y decidir si `foamWaveVideo` se activa en una fase posterior.

## 10. Estado de HubSpot
HubSpot está implementado a nivel código con configuración centralizada. Los formularios envían a Forms API usando `portalId`, `formId` y `region`.

Estado actual: funcional para pruebas.

Pendiente: validar que los IDs finales correspondan a la cuenta oficial del cliente, documentar listas activas, notificaciones, propietarios/contact owners y flujo operativo.

## 11. Estado de idiomas
El proyecto soporta EN/ES con contexto global y traducciones. La navegación tiene toggle de idioma.

Pendientes: persistir selección del usuario, mover textos hardcodeados restantes a traducciones, limpiar datos viejos de contacto dentro de `translations.ts` y revisar que Privacy Policy esté completa en ambos idiomas.

## 12. Pendientes externos
* videos finales
* posters
* reseñas seleccionadas
* cuenta oficial HubSpot
* cuenta Cloudflare
* dominio y DNS
* email oficial confirmado para producción
* enlaces oficiales de Facebook, TikTok, YouTube y Google Reviews
* decisión final sobre si WhatsApp queda solo en chatbot o también en otras áreas futuras
* confirmación de política de privacidad final del negocio

## 13. Recomendación para la siguiente fase
La siguiente fase debería ser una limpieza controlada de producción, empezando por datos oficiales y documentación: actualizar `site.ts`, limpiar contradicciones de `context.md`, crear guías de HubSpot/Cloudflare y corregir datos viejos en traducciones.

Después de eso conviene pasar a mejoras UX no destructivas: persistencia de idioma, revisión final mobile, posters de videos, reseñas reales y polish de galería.
