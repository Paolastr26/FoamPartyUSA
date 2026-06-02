# HubSpot Migration — Foam Party Pittsburgh

## 1. Objetivo

La cuenta oficial de HubSpot debe pertenecer al cliente de Foam Party Pittsburgh. La desarrolladora puede trabajar como usuaria invitada para configurar formularios, propiedades, notificaciones y segmentos, pero la propiedad final de los datos, contactos y formularios debe quedar bajo la cuenta oficial del negocio.

## 2. Variables de entorno

El proyecto centraliza la configuración en `src/data/hubspot.ts`.

Variables actuales:

```txt
VITE_HUBSPOT_PORTAL_ID
VITE_HUBSPOT_REGION
VITE_HUBSPOT_QUOTE_FORM_ID
VITE_HUBSPOT_PROMO_FORM_ID
VITE_HUBSPOT_PROMO_SUBSCRIPTION_TYPE_ID
```

Nota: el proyecto usa `VITE_HUBSPOT_PROMO_FORM_ID` para el formulario promocional de suscripción. No existe actualmente una variable llamada `VITE_HUBSPOT_SUBSCRIBE_FORM_ID`.

`VITE_HUBSPOT_PROMO_SUBSCRIPTION_TYPE_ID` corresponde al tipo de suscripción de HubSpot `Foam Party Promotions & Events`.

## 3. Flujo de cotización

El flujo de cotización usa su propio form ID de HubSpot: `VITE_HUBSPOT_QUOTE_FORM_ID`.

Este formulario captura datos del evento, como nombre, correo, teléfono, cantidad de invitados, dirección, fecha, hora, acceso a agua, acceso a electricidad, superficie y detalles adicionales.

Enviar una cotización no implica suscripción promocional automática. Este flujo debe mantenerse separado del formulario promocional.

Si el envío a HubSpot falla, el proyecto mantiene un fallback por email cuando el formulario lo requiere.

## 4. Flujo promocional

El flujo promocional usa su propio form ID de HubSpot: `VITE_HUBSPOT_PROMO_FORM_ID`.

Este formulario captura únicamente el email para promociones, eventos, novedades y sorteos. La sección exige una casilla visible de consentimiento antes del envío.

En HubSpot debe existir un segmento activo para contactos promocionales, separado de los contactos que solo solicitan cotización.

El consentimiento promocional se registra con `legalConsentOptions` y el tipo `Foam Party Promotions & Events`. El formulario promocional sigue enviando únicamente el campo `email` dentro de `fields`.

## 5. Pasos de migración

1. El cliente crea la cuenta oficial de HubSpot.
2. El cliente invita a la desarrolladora.
3. Crear formularios oficiales de cotización y suscripción.
4. Crear propiedades necesarias para datos del evento.
5. Configurar notificaciones internas para cotizaciones.
6. Crear segmento activo de suscriptores promocionales.
7. Reemplazar variables de entorno con los IDs oficiales.
8. Publicar un nuevo deploy.
9. Enviar pruebas reales desde cotización y suscripción.
10. Confirmar separación de flujos en HubSpot.

## 6. Checklist final

- [ ] Cuenta oficial pertenece al cliente.
- [ ] Desarrolladora tiene acceso correcto.
- [ ] Formulario de cotización oficial creado.
- [ ] Formulario promocional oficial creado.
- [ ] Tipo de suscripción `Foam Party Promotions & Events` configurado.
- [ ] Propiedades del evento configuradas.
- [ ] Notificaciones de cotización activas.
- [ ] Segmento de suscriptores creado.
- [ ] Variables actualizadas en deploy.
- [ ] Prueba de cotización recibida correctamente.
- [ ] Prueba de suscripción recibida correctamente.
- [ ] Contactos de cotización no quedan suscritos automáticamente.
