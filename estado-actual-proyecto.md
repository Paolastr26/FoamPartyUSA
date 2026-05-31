# Estado actual del proyecto - Foam Party Pittsburgh

## Resumen

Foam Party Pittsburgh es una landing page comercial para vender y captar leads de eventos de espuma en Pittsburgh. La pagina busca sentirse viva, visual, familiar y confiable. La experiencia actual combina video, galeria, animaciones suaves, formularios conectados a HubSpot, contacto directo, partners, privacidad y un mini chatbot visual con el pinguino.

La pagina reemplaza el flujo anterior basado en GoDaddy por un flujo mas organizado con HubSpot:

- Cotizaciones: llegan como leads/contactos para seguimiento inmediato.
- Suscripciones: guardan correos para futuras promociones y eventos.
- Contacto directo: permite llamar o abrir WhatsApp, segun la decision final del cliente.

## Stack tecnico

- Vite
- React
- TypeScript
- Tailwind CSS
- lucide-react para iconos
- HubSpot Forms API para formularios
- Cloudflare Pages como hosting planeado

## Estructura relevante

- `src/App.tsx`: composicion principal de la landing y ruta manual de privacidad.
- `src/components/Hero.tsx`: hero principal con imagen/video y llamadas a cotizar/contactar.
- `src/components/Navbar.tsx`: navegacion, logos, redes sociales, idioma y menu mobile.
- `src/components/BookingForm.tsx`: formulario de cotizacion conectado a HubSpot.
- `src/components/EmailSubscribe.tsx`: formulario de suscripcion conectado a HubSpot.
- `src/components/FoamChatbot.tsx`: mini chatbot visual con respuestas guiadas.
- `src/components/PrivacyPolicy.tsx`: pagina de privacidad.
- `src/components/PhotoMarquee.tsx`: galeria animada.
- `src/components/VideoSection.tsx`: seccion de videos.
- `src/data/media.ts`: registro central de imagenes y videos usados.
- `src/data/site.ts`: telefono, email, links sociales y datos de negocio.
- `src/data/hubspot.ts`: ids de HubSpot y configuracion base.
- `src/utils/hubspotForms.ts`: envio generico a HubSpot Forms API.
- `src/translations.ts`: contenido bilingue EN/ES.

## Identidad visual actual

- Logo principal: pinguino sin fondo.
- Logo de texto: `foamPartyTextLogo-transparent.png`.
- Favicon: pinguino.
- Paleta principal:
  - Azul foam.
  - Azul profundo/navy.
  - Amarillo/gold.
  - Naranja/acento.
  - Fondos oscuros modernos en secciones clave.
- Estilo:
  - Divertido, limpio y familiar.
  - Animaciones tipo Framer sin usar Framer Motion.
  - Menos formal en hero, mas emocional y visual.

## Secciones actuales

- Splash intro con pinguino animado.
- Navbar fijo blanco.
- Hero con imagen de fondo, CTA de cotizacion y CTA de contacto.
- Protocolos/core cards en estilo oscuro moderno.
- Galeria con marquee horizontal.
- Videos con clip principal y clips secundarios.
- Testimonios.
- FAQ.
- Formulario de cotizacion.
- Suscripcion para promociones/eventos.
- CTA de contacto directo.
- Our Partners.
- Footer con logos, redes, privacy policy y datos de contacto.
- Mini chatbot visual con el pinguino.

## HubSpot

HubSpot esta conectado desde el frontend usando Forms API.

Portal:

- `51528496`

Formulario de suscripcion/promociones:

- `3a2c8fa3-e771-4b87-a6eb-5c42f896e1ea`

Formulario de cotizacion:

- `79212f92-45d9-4478-b678-104976a0df34`

Notas:

- Estos ids no son secretos. Pueden estar en frontend.
- Las variables `VITE_HUBSPOT_*` existen como opcion para cambiarlos sin tocar codigo.
- El formulario de cotizacion tiene fallback por email si HubSpot rechaza el envio.
- El flujo ideal es que HubSpot clasifique automaticamente suscriptores vs cotizaciones por formulario/lista activa.

## Estado de calidad

Ultima auditoria local:

- `npm run typecheck`: pasa.
- `npm run lint`: pasa con 1 warning.
- `npm run build`: pasa.
- `npm audit --omit=dev`: 0 vulnerabilidades de produccion.
- `npm audit`: reporta vulnerabilidades en dependencias de desarrollo/tooling que deben actualizarse antes de entrega final.

Warning actual:

- `src/context/LanguageContext.tsx` exporta componente y hook en el mismo archivo. No rompe el sitio; solo afecta Fast Refresh en desarrollo.

## Riesgos conocidos

1. Ruta `/privacy`

La pagina usa una ruta manual con `window.location.pathname`. En Cloudflare debe agregarse fallback SPA para evitar 404 al entrar directo a `/privacy`.

2. Peso de assets

El sitio tiene videos e imagenes optimizadas, pero tambien conserva originales pesados `.HEIC` y `.MOV` dentro del repo. Esto no rompe el build, pero hace el repositorio mas pesado.

3. Carga de videos

La seccion de videos puede reproducir varios clips a la vez. Visualmente se siente viva, pero puede afectar mobile y conexiones lentas.

4. Vulnerabilidades de desarrollo

Produccion esta limpia, pero hay herramientas de desarrollo con versiones que `npm audit` marca. Se deben actualizar con cuidado y validar build.

5. Tests automatizados

No hay tests automatizados. Para una landing es aceptable al inicio, pero formularios y rutas criticas deberian tener al menos un checklist QA o pruebas basicas.

6. Idioma

El idioma inicia en ingles por defecto y no se guarda entre visitas. Si el cliente quiere recordar idioma, se puede usar `localStorage`.

## Decisiones actuales del proyecto

- No hablar de precios en el chatbot ni en la pagina.
- Usar HubSpot para reemplazar el flujo manual de bandeja GoDaddy.
- Mantener el sitio como landing principal, no como app grande.
- Mantener el hero actual sin redisenarlo por ahora.
- Mantener `foamWaveVideo` aunque hoy no este en la seccion visible, porque se utilizara.
- Preparar el sitio para Cloudflare Pages.

## Proximos pasos recomendados

1. Agregar fallback SPA para Cloudflare.
2. Optimizar videos y carga de media.
3. Sacar originales pesados del repo o ignorarlos.
4. Actualizar dependencias para cerrar vulnerabilidades de desarrollo.
5. Agregar checklist QA o pruebas basicas.
6. Hacer prueba completa de formularios en HubSpot.
7. Preparar guia para el cliente sobre HubSpot y flujo de trabajo.

