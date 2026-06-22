## Resultado de la inspección

Ya extraje los `entry.<id>` reales de los dos formularios.

### Form A — Cotización
`https://docs.google.com/forms/d/e/1FAIpQLScVNnP-LK5sVwf9nE-S5lqGMyc8K4XTt1xjZlhYDBK_GY3pxQ/formResponse`

| Campo web | Entry ID | Tipo en GForm |
|---|---|---|
| nombre    | `entry.175636472`  | Respuesta corta |
| telefono  | `entry.1103742791` | Respuesta corta |
| email     | `entry.4909386`    | Respuesta corta |
| interes   | `entry.1689247405` | Respuesta corta |
| proyecto  | `entry.2050298893` | Párrafo |
| origen    | `entry.913101827`  | Párrafo |
| fecha ISO | `entry.1004263192` | **Fecha (type 9)** ⚠️ |

### Form B — Libro de Reclamaciones
`https://docs.google.com/forms/d/e/1FAIpQLSfpj4uLN-S59iwIsVjmpV524G-hlm-kaIa7pmbbd9McgGFDgw/formResponse`

| Campo web | Entry ID | Tipo en GForm |
|---|---|---|
| tipo      | `entry.1527674551` | Respuesta corta |
| nombre    | `entry.1040707498` | Respuesta corta |
| dni       | `entry.97868022`   | Respuesta corta |
| email     | `entry.788639953`  | Respuesta corta |
| telefono  | `entry.1046872675` | Respuesta corta |
| producto  | `entry.780427952`  | **Desplegable (type 2)** ⚠️ |
| detalle   | `entry.365135164`  | Párrafo |
| origen    | `entry.1803911142` | **Desplegable (type 2)** ⚠️ |
| fecha ISO | `entry.735531945`  | **Fecha (type 9)** ⚠️ |

### ⚠️ Tres campos no coinciden con lo que pedimos
Te pedí "Respuesta corta" para todos, pero Google Forms creó:
- **Form A → FECHA DE ENVIO** como tipo **Fecha**
- **Form B → PRDUCTO O SERVICIO** y **ORIGEN** como **Desplegable**
- **Form B → FECHA DE ENVIO** como tipo **Fecha**

Los campos de fecha y desplegable rechazan valores libres → Google descarta toda la respuesta silenciosamente (devuelve 200 igual). Hay dos caminos:

**Opción 1 (recomendada, rápida):** edita los 3 campos en cada Form a **"Respuesta corta"** y dame OK. No necesitas regenerar el form ni cambiar URLs ni IDs — los `entry.<id>` se conservan al cambiar el tipo.

**Opción 2:** los dejo así y en el código:
- omito los campos `fecha` (no se enviarán; quedará vacía en la hoja).
- envío `origen = "Web promatden.com"` y `producto = <valor del usuario>` aun sabiendo que si no coincide con una opción del desplegable, Google los descartará.

---

## Plan de implementación (al pasar a build mode, tras confirmar Opción 1 u Opción 2)

### Parte 1 — `src/routes/api/public/contact.ts`
- Reemplazo el bloque Resend (fetch al gateway) por:
  ```ts
  const body = new URLSearchParams({
    'entry.175636472': nombre,
    'entry.1103742791': telefono,
    'entry.4909386': email,
    'entry.1689247405': interes || '',
    'entry.2050298893': proyecto,
    'entry.913101827': 'Web promatden.com — Cotización',
    'entry.1004263192': new Date().toISOString().slice(0,10), // YYYY-MM-DD
  })
  const res = await fetch(
    'https://docs.google.com/forms/d/e/1FAIpQLScVNnP-LK5sVwf9nE-S5lqGMyc8K4XTt1xjZlhYDBK_GY3pxQ/formResponse',
    { method: 'POST', headers: {'Content-Type':'application/x-www-form-urlencoded'}, body }
  )
  if (!res.ok) return new Response(JSON.stringify({error:'No se pudo enviar'}), {status:502, headers:{'Content-Type':'application/json'}})
  return new Response(JSON.stringify({ok:true}), {status:200, headers:{'Content-Type':'application/json'}})
  ```
- Mantengo: validación Zod, honeypot, mensajes de error y códigos HTTP exactos que ya consume el frontend → **cero cambios visuales**.
- Elimino el chequeo de `LOVABLE_API_KEY` / `RESEND_API_KEY` (ya no se usan en este flujo, pero **dejo las env vars intactas** en `.env` para reactivar Resend después).

### Parte 2 — `src/routes/api/public/reclamo.ts`
Mismo patrón con los IDs de Form B. Mapeo de `tipo` (Reclamo/Queja), `producto`, `detalle`, etc. → `entry.*` correspondientes. `origen` → `"Web promatden.com — Libro de Reclamaciones"`.

### Parte 3 — Sin tocar nada del frontend
Los componentes del formulario siguen llamando a `/api/public/contact` y `/api/public/reclamo` con el mismo JSON y reciben la misma respuesta `{ok:true}` / `{error:...}`. El usuario final no nota nada.

### Parte 4 — Verificación
1. Envío POST de prueba a cada endpoint con `stack_modern--invoke-server-function`.
2. Confirmas que aparece una fila nueva en cada Google Sheet vinculada.
3. Pruebas manuales desde la web publicada.

### Reversión futura a Resend
Cuando verifiques `send.promatden.com` en Resend, restauro los dos archivos al código Resend anterior (cambio de 1 sola sección por archivo). Las env vars siguen en `.env`.

---

**Antes de aplicar, confírmame:**
1. ¿Vas con la **Opción 1** (cambias los 3 campos a "Respuesta corta") o la **Opción 2** (los dejo y asumimos que campo fecha/desplegable queda vacío)?
2. ¿El texto de `Origen` te sirve como `"Web promatden.com — Cotización"` y `"Web promatden.com — Libro de Reclamaciones"`, o prefieres otro?
