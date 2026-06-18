## Objetivo
Habilitar el envío real de los formularios desde un `from` propio de `promatden.com`, para que los correos lleguen a `cesarespinoza@promatden.com` sin ser rechazados por Resend (modo testing).

---

## Parte 1 — Lo que tú haces en Resend (una sola vez)

1. Entra a https://resend.com/domains → **Add Domain**.
2. Recomendado: usar un **subdominio dedicado** para envíos, no la raíz. Sugerencia: `send.promatden.com` (o `mail.promatden.com`). Esto protege la reputación del dominio principal y no interfiere con el correo corporativo que ya uses en `@promatden.com`.
3. Resend te mostrará 3–4 registros DNS **generados específicamente para tu cuenta** (los valores son únicos, no se pueden inventar). Serán de estos tipos:

   | Tipo  | Nombre (host)                 | Propósito                          |
   |-------|-------------------------------|------------------------------------|
   | MX    | `send`                        | Recepción de bounces (prio 10)     |
   | TXT   | `send`                        | SPF (`v=spf1 include:amazonses.com ~all`) |
   | TXT   | `resend._domainkey.send`      | DKIM (clave pública larga)         |
   | TXT   | `_dmarc` (opcional, recomendado) | DMARC (`v=DMARC1; p=none;`)     |

   Copia los valores **exactos** que te muestre Resend y pégalos en el panel DNS de tu proveedor (donde gestionas `promatden.com`).

4. Espera la propagación (normalmente 5–30 min, hasta 72 h en el peor caso) y pulsa **Verify** en Resend hasta que el dominio aparezca como **Verified**.

5. Avísame cuando el estado sea **Verified**. (No hace falta API key nueva — la actual ya sirve una vez verificado el dominio.)

---

## Parte 2 — Cambio de código que aplico yo (al pasar a build mode)

Una vez confirmes “Verified”, edito únicamente los dos endpoints, cambiando el remitente. El destinatario ya es `cesarespinoza@promatden.com` y se queda igual.

**`src/routes/api/public/contact.ts`**
- `from: 'Promatden <onboarding@resend.dev>'` → `from: 'Promatden <no-reply@send.promatden.com>'`

**`src/routes/api/public/reclamo.ts`**
- `from: 'Promatden <onboarding@resend.dev>'` → `from: 'Promatden <no-reply@send.promatden.com>'`

`reply_to` se mantiene apuntando al email del usuario que rellena el formulario, para que César pueda responder directamente desde su bandeja.

Si prefieres otro buzón visible (p. ej. `contacto@send.promatden.com` o `formularios@…`) lo ajusto al momento de aplicar.

---

## Parte 3 — Verificación post-cambio

1. Enviar el formulario de cotización y el de reclamos desde la web publicada.
2. Revisar los logs del servidor para confirmar `200 OK` de Resend (sin `403 validation_error`).
3. Confirmar recepción en `cesarespinoza@promatden.com` (revisar también spam la primera vez).

---

## Notas
- **No** hace falta que César abra una cuenta propia de Resend; con verificar `promatden.com` en la cuenta actual es suficiente.
- **No** se toca la API key (`RESEND_API_KEY` sigue igual).
- **No** se toca el destinatario ni la lógica de los formularios.
- Si en el futuro quieres separar facturación/propiedad, se puede migrar a una cuenta de Resend de César sin tocar el código (solo cambiar la API key).