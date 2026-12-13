# Formulario de la web

## Cómo funciona ahora

El formulario llega a **administracion@nextidealab.com.pe** mediante el proyecto **Formulario web** de Google Apps Script, creado y autorizado en esa cuenta. Probado de punta a punta el 13/12/2026.

La dirección de conexión está en `.env.local` (variable `LEAD_WEBHOOK_URL`, no se sube a GitHub). Al publicar la web hay que cargar esa misma variable en el hosting; sin ella el formulario muestra error y ofrece WhatsApp.

No compartas esa dirección: cualquiera que la tenga puede enviarte correos con ese formato.

## Cómo se creó (solo si hay que rehacerlo)

1. Entra a <https://script.google.com> con la cuenta **administracion@nextidealab.com.pe**.
2. Pulsa **Nuevo proyecto**. Ponle de nombre `Formulario web`.
3. Borra lo que aparece, pega este código y guarda:

```js
const DESTINO = "administracion@nextidealab.com.pe";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const campos = [
    ["Nombre", d.name],
    ["Correo", d.email],
    ["Celular", d.phone],
    ["Solicitud para", d.audience === "empresa" ? "Una empresa" : "Un profesional"],
    ["Organización", d.company],
    ["Cargo", d.role],
    ["Participantes", d.size],
    ["Interés", d.interest],
    ["Certificación", d.certification],
    ["Mensaje", d.message],
    ["Autorizó ser contactado", "Sí"],
    ["Página desde donde escribió", d.page],
    ["Fecha", Utilities.formatDate(new Date(), "America/Lima", "dd/MM/yyyy HH:mm")],
  ];

  MailApp.sendEmail({
    to: DESTINO,
    replyTo: d.email,
    name: "Web Next Idea Lab",
    subject: ("Nueva solicitud web: " + d.name + (d.interest ? " · " + d.interest : "")).replace(/\s+/g, " "),
    body: campos.filter(function (c) { return c[1]; }).map(function (c) { return c[0] + ": " + c[1]; }).join("\n"),
  });

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

4. Arriba a la derecha: **Implementar → Nueva implementación**.
5. En el engranaje elige **Aplicación web**.
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
6. Pulsa **Implementar** y acepta los permisos que pide Google (es para que el script envíe correos a tu nombre).
7. Copia la **URL de la aplicación web** (termina en `/exec`).
8. En la carpeta del proyecto, crea un archivo llamado `.env.local` con una sola línea:

```
LEAD_WEBHOOK_URL=pega_aqui_la_url
```

Al publicar la web, carga esa misma variable en el hosting.

**Para probar:** envía el formulario de la web con tus datos y revisa la bandeja de `administracion@`. Al responder ese correo, la respuesta va directo a la persona que escribió.
