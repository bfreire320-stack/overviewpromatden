import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfpj4uLN-S59iwIsVjmpV524G-hlm-kaIa7pmbbd9McgGFDgw/formResponse'

const ReclamoSchema = z.object({
  nombre: z.string().trim().min(1).max(100),
  dni: z.string().trim().min(4).max(20),
  email: z.string().trim().email().max(150),
  telefono: z.string().trim().min(5).max(30),
  tipo: z.enum(['Reclamo', 'Queja']),
  producto: z.string().trim().min(1).max(200),
  detalle: z.string().trim().min(1).max(3000),
  website: z.string().max(0).optional().default(''),
})

export const Route = createFileRoute('/api/public/reclamo')({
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

        const parsed = ReclamoSchema.safeParse(payload)
        if (!parsed.success) {
          return new Response(
            JSON.stringify({ error: 'Datos inválidos', details: parsed.error.flatten() }),
            { status: 400, headers: { 'Content-Type': 'application/json' } },
          )
        }

        if (parsed.data.website && parsed.data.website.length > 0) {
          return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        }

        const { nombre, dni, email, telefono, tipo, producto, detalle } = parsed.data

        const body = new URLSearchParams({
          'entry.1527674551': tipo,
          'entry.1040707498': nombre,
          'entry.97868022': dni,
          'entry.788639953': email,
          'entry.1046872675': telefono,
          'entry.780427952': producto,
          'entry.365135164': detalle,
          'entry.1803911142': 'Web promatden.com — Libro de Reclamaciones',
          'entry.735531945': new Date().toISOString().slice(0, 10),
        })

        try {
          const res = await fetch(FORM_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body,
          })

          if (!res.ok) {
            console.error('Google Forms error (reclamo)', res.status)
            return new Response(
              JSON.stringify({ error: 'No se pudo enviar el reclamo' }),
              { status: 502, headers: { 'Content-Type': 'application/json' } },
            )
          }
        } catch (err) {
          console.error('Google Forms fetch failed (reclamo)', err)
          return new Response(
            JSON.stringify({ error: 'No se pudo enviar el reclamo' }),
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
