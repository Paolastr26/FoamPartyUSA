# Design direction

## Principio general

La web debe sentirse como una fiesta de espuma real: brillante, ligera, rápida y alegre. Pero también debe sentirse confiable para padres, escuelas, empresas y organizadores de eventos.

La dirección correcta es: diversión visual + estructura profesional + conversión clara.

No queremos una landing genérica de SaaS ni una página demasiado infantil. Queremos una marca local, memorable y con movimiento.

## Personalidad visual

- Viva, fresca y limpia.
- Energética sin ser caótica.
- Familiar y segura.
- Profesional para eventos corporativos y comunitarios.
- Muy visual: espuma, gente, movimiento, música, glow, verano.

## Paleta

La paleta actual funciona como punto de partida:

- Cream: `#FAFAF7`
- Dark: `#1A1A18`
- Text dark: `#2C2C2A`
- Teal: `#38C9B0`
- Lavender: `#A78BFA`
- Pink: `#F472B6`
- Mint: `#E1F7F2`
- Soft lavender: `#F0EEFF`
- Peach: `#FFF0E8`

Recomendación: mantener teal como color de acción principal y usar lavender/pink como acentos de energía. Evitar que todo sea pastel; las secciones oscuras ayudan a dar contraste y hacen que el media real destaque.

## Tipografía

Actual:

- Nunito para UI y texto.
- Caveat como acento informal.

Recomendación:

- Mantener Nunito si se quiere una personalidad friendly.
- Usar Caveat con moderación: firmas, micro-accentos o palabras cortas, no para contenido importante.
- Ajustar escala tipográfica para mobile: el hero actual puede funcionar, pero hay que cuidar saltos de línea y evitar titulares gigantes en contenedores compactos.

## Layout

Estructura recomendada:

1. Navbar sticky con CTA visible.
2. Hero con video/imagen real, claim claro y CTA.
3. Banda de confianza rápida: seguro, biodegradable, setup profesional, Pittsburgh.
4. Servicios o protocolos en cards limpias.
5. Galería/marquee con fotos reales.
6. Video full-width con overlay mínimo.
7. Glow Foam Party como sección especial cuando haya assets.
8. Testimonials reales.
9. FAQ.
10. Formulario de cotización.
11. Footer con contacto real y redes.

## Tratamiento de media

Assets aplicados ahora:

- Hero: `hero-foam-party.mp4`, porque es diurno, claro y comunica la fiesta rápido.
- Video destacado: `glow-foam-party.mp4`, porque tiene mayor impacto visual y diferencia el servicio glow.
- Clips secundarios: `foam-blast.mp4`, `foam-wave.mp4`, `crowd-energy.mp4`.
- Galería: fotos reales de grupo y niños cubiertos de espuma para maximizar emoción y confianza.

Mientras no existan fotos/videos finales:

- Usar placeholders visuales consistentes, no textos grandes de "Video Placeholder".
- Crear un componente `MediaPlaceholder` con gradiente, icono discreto y label técnico opcional solo en desarrollo.
- Mantener dimensiones finales desde ahora para evitar saltos de layout cuando lleguen los assets.

Cuando lleguen assets:

- Hero: video corto, alegre, con espuma visible en los primeros 2 segundos.
- Gallery: fotos reales con gente, espuma, máquina/setup y eventos distintos.
- Video section: clip horizontal full-width, sin parecer stock.
- Glow section: usar video/foto nocturna con luz o color.

## Sistema de animación estilo Framer

El entorno actual no tiene `npm` disponible, así que se implementó una capa propia de motion tipo Framer con CSS + IntersectionObserver. Si luego se instala `framer-motion`, se puede cambiar internamente sin rediseñar las secciones.

Archivos recomendados:

- `src/components/motion/Reveal.tsx`
- `src/components/motion/Stagger.tsx`
- Clases globales `.motion-reveal`, `.media-lift`, `.video-card`, `.image-card`
- Futuro: `src/motion/variants.ts` y `framer-motion` si se quiere motion más avanzado.

### Reglas de movimiento

- Animaciones de entrada suaves al hacer scroll.
- Stagger en grupos de cards.
- Microinteracciones en botones y links.
- Movimiento continuo solo donde tenga sentido: burbujas, media, marquee.
- Duraciones cortas: 0.35s a 0.8s.
- Easing con sensación elástica ligera, no caricaturesca.
- Respetar `prefers-reduced-motion`.

### Variants base

- `fadeUp`: opacidad 0 a 1, y 24px abajo a posición final.
- `fadeIn`: opacidad simple para fondos/media.
- `scaleIn`: para cards o badges.
- `staggerContainer`: delay pequeño entre hijos.
- `slideReveal`: para navbar/mobile menu.
- `mediaZoom`: zoom muy sutil en imágenes/videos al entrar.

## Plan de animaciones por sección

### Navbar

- Entrada inicial con fade/slide desde arriba.
- Al hacer scroll: transición suave de fondo, blur y sombra.
- Mobile menu: usar `AnimatePresence` para entrar/salir con fade y slide.
- Links con underline animado o cambio de color sutil.

### Hero

- Badge entra primero.
- Headline entra por líneas con stagger.
- Subtítulo y CTAs entran después.
- Media blob entra con scale y leve rotación.
- El borde/blob puede respirar muy sutilmente, pero conviene migrarlo de CSS suelto a motion o dejarlo como CSS controlado.
- CTA principal con hover: lift pequeño, shadow y scale 1.02.

### Protocols

- Header con reveal.
- Cards con stagger al entrar al viewport.
- Hover: levantar 6px, icono rota o escala levemente, número de fondo se desplaza un poco.
- Evitar popups decorativos demasiado random; que el hover se sienta intencional.

### PhotoMarquee

- Mantener movimiento continuo, pero convertir los items en media real.
- Hover: pausar marquee, subir imagen, mostrar label con fade.
- En mobile, bajar velocidad o mostrar carrusel/swipe si el marquee se siente pesado.

### VideoSection

- Al entrar: video hace fade in y zoom 1.03 a 1.
- Overlay text con reveal.
- Botón mute con tap animation.
- Fallback visual elegante si no hay video.

### Testimonials

- Cards con stagger.
- Hover: enderezar rotación levemente y elevar.
- Stars con pequeño stagger o fade.

### FAQ

- Reemplazar transición por `height: auto` usando Framer Motion.
- Icono rota con motion.
- Contenido entra con fade y leve y.

### BookingForm

- Reveal del bloque de formulario.
- Inputs con focus claro pero sobrio.
- Submit con loading state visible.
- Confirmación con `AnimatePresence`, bubbles controladas y checkmark animado.
- No abusar de burbujas sobre toda la pantalla si molesta en mobile.

### Footer

- Entrada suave de columnas.
- Social links con hover simple.

## Limpieza visual recomendada

- Reducir `rounded-[24px]` en cards y formularios a un sistema más consistente, por ejemplo 16px o 20px según jerarquía.
- Mover estilos inline repetidos a tokens, clases o componentes.
- Evitar fondos decorativos de orbs grandes si compiten con el media real.
- Crear `SectionHeader` para eyebrow/title/accent.
- Crear `Button` con variantes `primary`, `outline`, `dark`.
- Crear `Container` para ancho máximo y padding.
- Definir un patrón claro para secciones claras/oscuras.

## Componentes recomendados

- `components/ui/Button.tsx`: creado.
- `components/ui/Container.tsx`: creado.
- `components/ui/SectionHeader.tsx`: creado.
- `components/ui/MediaPlaceholder.tsx`: creado.
- `components/motion/Reveal.tsx`: creado.
- `components/motion/Stagger.tsx`: creado.
- `data/site.ts`: creado.
- `data/media.ts`: creado.
- Futuro: `components/ui/SocialLinks.tsx`.
- Futuro: `data/faqs.ts` y `data/testimonials.ts` si el contenido crece.

## Criterios de calidad

Antes de considerar la página lista:

- Build sin errores.
- Lint/typecheck sin errores relevantes.
- Mobile 360px/390px/430px sin textos cortados.
- Desktop 1440px con hero fuerte y sección siguiente visible.
- Botones y links reales.
- Formulario conectado o claramente protegido contra envíos falsos.
- Videos no bloquean performance inicial.
- Imágenes con dimensiones estables y alt text.
- Motion desactivable con `prefers-reduced-motion`.
- Lighthouse/performance razonable después de agregar media.
