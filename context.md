# Contexto del proyecto

## Proyecto

Foam Party Pittsburgh es una web comercial para vender y recibir solicitudes de cotización de fiestas de espuma en Pittsburgh y alrededores. El objetivo no es solo verse moderna, sino transmitir tres ideas al primer vistazo:

- Diversión inmediata: la página debe sentirse energética, visual y viva.
- Seguridad y confianza: el servicio debe parecer profesional, limpio y apto para niños, adultos, mascotas y eventos grandes.
- Conversión clara: el usuario debe poder pedir una cotización rápido desde desktop o mobile.

## Estado actual

El proyecto local viene clonado/exportado desde Bolt y está construido con:

- Vite
- React
- TypeScript
- Tailwind CSS
- `lucide-react`
- `@fontsource/nunito` y `@fontsource/caveat`
- `@emailjs/browser` para el formulario, configurado para leer credenciales desde variables de entorno

La app está organizada como una landing page de una sola página en `src/App.tsx`, con secciones principales:

- `Navbar`
- `Hero`
- `Protocols`
- `PhotoMarquee`
- `VideoSection`
- `Testimonials`
- `FAQ`
- `BookingForm`
- `EmailSubscribe`
- `Footer`

También existe soporte bilingüe EN/ES mediante `LanguageContext` y `src/translations.ts`.

## Referencia actual del negocio

Sitio actual de referencia: https://foampartypittsburgh.com/

Puntos importantes que aparecen en el sitio actual y conviene conservar o mejorar:

- Teléfono real visible: `(412) 407-5921`.
- Enfoque en foam parties, foam machine rental y glow foam parties.
- Mensaje de seguridad: espuma biodegradable, no tóxica, hipoalergénica y segura para niños/adultos.
- Servicio con máquinas FoamDaddy y operadores profesionales.
- Formularios de contacto/cotización con datos de evento.
- FAQ sobre solución, agua/electricidad, lluvia, precio y anticipación.
- Eventos públicos/free events y testimonials reales.
- Oportunidad de migrar contenido útil del sitio actual hacia una experiencia más moderna.

## Meta de esta versión

Convertir la página clonada desde Bolt en una landing más pulida, rápida, creíble y emocional. La página debe sentirse como una marca real, no como un template.

Prioridades:

1. Limpiar deuda de clon/template.
2. Preparar una arquitectura clara para fotos y videos reales.
3. Crear un sistema de animaciones consistente estilo Framer Motion.
4. Mejorar conversión del formulario y CTAs.
5. Mantener performance, accesibilidad y mobile-first.

## Assets disponibles

Se agregaron assets reales en `src/assets/img` y se prepararon versiones web optimizadas en `src/assets/media`.

Videos originales analizados:

- `IMG_0298.MOV`: clip diurno con pelota, espuma y niños. Mejor impacto en el hero por claridad inmediata.
- `IMG_1587.MOV`: glow foam nocturno con luces. Mejor impacto como video destacado/premium.
- `IMG_6896.MOV`: espuma densa y textura de foam. Mejor como soporte en sección de videos.
- `IMG_6902.MOV`: campo de espuma con acción. Mejor como clip secundario.
- `IMG_6903.MOV`: grupo en espuma. Mejor como social proof/crowd energy.

Videos web generados:

- `src/assets/media/hero-foam-party.mp4`
- `src/assets/media/glow-foam-party.mp4`
- `src/assets/media/foam-blast.mp4`
- `src/assets/media/foam-wave.mp4`
- `src/assets/media/crowd-energy.mp4`

Imágenes usadas:

- Foto panorámica de grupo: buena para prueba social/comunidad y galería.
- Fotos verticales de niños cubiertos de espuma: muy fuertes para galería porque muestran emoción, escala humana y confianza.
- `IMG_6907.HEIC`: pendiente de conversión/revisión porque el entorno local no pudo leerla visualmente.

## Assets pendientes o futuros

Aunque ya hay assets reales, el proyecto debe quedar preparado para recibir:

- Video principal del hero.
- Video horizontal para sección full-width.
- Galería de eventos reales.
- Posibles clips cortos verticales estilo social/reel.
- Fotos de equipo, máquina, niños jugando, glow foam, eventos comunitarios y setups.

La estructura actual permite reemplazar assets desde `src/data/media.ts` sin tocar la lógica de componentes.

## Limpieza aplicada

- El paquete se renombró a `foam-party-pittsburgh`.
- Se removió Supabase de las dependencias y del lockfile porque no se estaba usando.
- Se creó `src/data/site.ts` para centralizar teléfono, email, ubicación y redes.
- Se creó `src/data/media.ts` para centralizar imágenes y videos.
- Se eliminaron rutas directas tipo `/src/assets/...` en componentes principales.
- Se sustituyeron placeholders de video/galería por assets reales.
- Se agregaron componentes UI base: `Button`, `Container`, `SectionHeader`, `MediaPlaceholder`.
- Se agregó un sistema de motion propio tipo Framer: `Reveal`, `Stagger` y clases CSS con easing/viewport reveal.
- Se agregó soporte global para `prefers-reduced-motion`.
- El formulario ahora lee EmailJS desde variables `VITE_EMAILJS_*` y usa fallback por `mailto:` si no están configuradas.

## Limpieza pendiente

- Confirmar redes sociales reales. Los links están centralizados en `src/data/site.ts`.
- Confirmar email final de recepción.
- Configurar variables de entorno de EmailJS si se quiere envío directo sin abrir cliente de correo.
- Revisar/corregir copy final en EN/ES antes de publicar.
- Convertir o descartar `IMG_6907.HEIC`.
- Validar build/lint cuando `npm` esté disponible en el entorno local.

## Decisiones de producto recomendadas

- La home debe abrir con una experiencia visual fuerte: video o imagen real de espuma en acción.
- El CTA principal debe ser `Get Quote` / `Cotizar`.
- La navegación debe favorecer conversión: servicios, galería, videos, FAQ, cotizar.
- El contenido debe sonar cercano, alegre y profesional, sin sentirse infantil.
- La seguridad debe aparecer temprano, porque padres, escuelas y eventos corporativos necesitan confianza.
- La galería y videos son claves: este negocio se vende visualmente.
- Los testimonials deben idealmente ser reales o migrados del sitio actual.

## Riesgos

- Sin media real, la página puede sentirse artificial aunque el layout sea bueno.
- Demasiada animación puede bajar la confianza o afectar performance en mobile.
- El formulario no está listo para producción hasta configurar credenciales, validación y destino real.
- Si no se centralizan datos del negocio, será fácil dejar teléfonos, emails o links inconsistentes.

## Próximo foco recomendado

1. Confirmar datos finales del negocio.
2. Ejecutar build/typecheck/lint en un entorno con `npm`.
3. Hacer QA visual mobile/desktop.
4. Ajustar copy y orden de secciones según conversión.
5. Conectar EmailJS o backend final de leads.
