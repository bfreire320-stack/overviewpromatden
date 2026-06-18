import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'
const RECIPIENT = 'cesarespinoza@promatden.com'

const ContactSchema = z.object({
  nombre: z.string().trim().min(1).max(100),
  telefono: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(150),
  interes: z.string().trim().max(150).optional().default(''),
  proyecto: z.string().trim().min(1).max(2000),
  // honeypot — must be empty
  website: z.string().max(0).optional().default(''),
})

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export const Route = createFileRoute('/api/public/contact')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown
        try {
          payload = await request.json()
        } catch {
          return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
          })
        }

        const parsed = ContactSchema.safeParse(payload)
        if (!parsed.success) {
          return new Response(
            JSON.stringify({ error: 'Datos inválidos', details: parsed.error.flatten() }),
            { status: 400, headers: { 'Content-Type': 'application/json' } },
          )
        }

        // Honeypot triggered — silently succeed
        if (parsed.data.website && parsed.data.website.length > 0) {
          return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        }

        const { nombre, telefono, email, interes, proyecto } = parsed.data

        const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY
        const RESEND_API_KEY = process.env.RESEND_API_KEY
        if (!LOVABLE_API_KEY || !RESEND_API_KEY) {
          console.error('Missing email credentials')
          return new Response(
            JSON.stringify({ error: 'Servicio de email no configurado' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } },
          )
        }

        const html = `
          <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a;max-width:560px">
            <h2 style="margin:0 0 16px;font-size:20px">Nueva solicitud de cotización</h2>
            <table style="border-collapse:collapse;width:100%;font-size:14px">
              <tr><td style="padding:8px 0;color:#64748b;width:160px">Nombre</td><td style="padding:8px 0">${escapeHtml(nombre)}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Teléfono</td><td style="padding:8px 0">${escapeHtml(telefono)}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Correo</td><td style="padding:8px 0">${escapeHtml(email)}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Interés</td><td style="padding:8px 0">${escapeHtml(interes || '—')}</td></tr>
            </table>
            <h3 style="margin:24px 0 8px;font-size:15px">Mensaje / proyecto</h3>
            <div style="white-space:pre-wrap;background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:10px;font-size:14px;line-height:1.5">${escapeHtml(proyecto)}</div>
            <p style="margin:24px 0 0;color:#94a3b8;font-size:12px">Enviado desde el formulario de promatden.com</p>
          </div>
        `

        const text = [
          'Nueva solicitud de cotización',
          '',
          `Nombre: ${nombre}`,
          `Teléfono: ${telefono}`,
          `Correo: ${email}`,
          `Interés: ${interes || '—'}`,
          '',
          'Mensaje / proyecto:',
          proyecto,
        ].join('\n')

        const res = await fetch(`${GATEWAY_URL}/emails`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            'X-Connection-Api-Key': RESEND_API_KEY,
          },
          body: JSON.stringify({
            from: 'Promatden <no-reply@send.promatden.com>',
            to: [RECIPIENT],
            reply_to: email,
            subject: `Nueva cotización — ${nombre}`,
            html,
            text,
          }),
        })

        const body = await res.json().catch(() => ({}))
        if (!res.ok) {
          console.error('Resend error', res.status, body)
          return new Response(
            JSON.stringify({ error: 'No se pudo enviar el email' }),
            { status: 502, headers: { 'Content-Type': 'application/json' } },
          )
        }

        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      },
    },
  },
})
