# Antes de publicar

## Obligatorio
1. Revisar las fechas en `lib/content.ts` (las actuales son las de management30.com/facilitators/brando-maco/).
2. Validar en `lib/content.ts` los textos de cada curso y las preguntas frecuentes.
3. Revisar la política de privacidad con un abogado (`app/privacidad/page.tsx`).
4. Cargar en el hosting la variable `LEAD_WEBHOOK_URL` (está en `.env.local`) y enviar una solicitud de prueba. Ver `CONECTAR_FORMULARIO.md`.
5. Confirmar permiso para mostrar los logos de clientes.
6. Confirmar que el Ciclo NEXT (`components/CicloNext.tsx`) describe cómo se trabaja realmente.
7. Verificar en INDECOPI el logo y el nombre "Ciclo NEXT" antes de registrarlos.
8. Fotos: las actuales son de banco (Pexels, uso comercial gratuito). Reemplazarlas por fotos de talleres propios cuando existan (`lib/photos.ts`).
9. Logos e insignias de Certiprof y Management 3.0: confirmar que el acuerdo de partner/facilitador permite mostrarlos. Las insignias salen de management30.com/workshops.
10. La insignia de partner CPLS de Certiprof vence el 10 de enero de 2027: renovarla y actualizar imagen y enlace en `components/Partners.tsx`.
11. Poner fechas a las próximas certificaciones (`lib/content.ts`).
12. Validar los datos del examen y el proceso de pago de la certificación Kaizen (`KAIZEN_CIP` en `lib/content.ts`), tomados de la web anterior.
13. Validar "Qué logras" y "Qué desarrollas" de los 5 frentes (`PILLARS` en `lib/content.ts`).

14. Confirmar que las seis personas de los testimonios autorizan publicar su nombre y su frase (`TESTIMONIALS` en `lib/content.ts`).

## Hosting
La web necesita un hosting que ejecute Node.js (por ejemplo, Vercel, o un servidor con `npm run build` y `npm start`).
Un hosting solo de archivos estáticos (o solo PHP) no sirve para el envío del formulario.
Las variables están explicadas en `.env.example`. Al cambiarlas hay que volver a compilar.

## Opcional
- Casos de éxito reales: lista `CASES` en `lib/content.ts`. La sección aparece sola en Para empresas.
- Si el nuevo sitio reemplaza al actual, redirigir las direcciones antiguas para no perder posiciones en Google.

## Página del libro Ascendido sin manual
Vive en `/ascendido-sin-manual`, con `/taller` y `/terminos`. Se edita en su propia carpeta y se trae aquí con `node scripts/traer-libro.mjs`; no edites `libro/` ni `public/ascendido-sin-manual/` a mano.
Los formularios usan la misma `LEAD_WEBHOOK_URL`. Este repositorio es público: no subas los PDF completos del libro ni de los bonos.
El enlace de pago, el precio y la fecha de la oferta están en `js/config.js` del libro.
