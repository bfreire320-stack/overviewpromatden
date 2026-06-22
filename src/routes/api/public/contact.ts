import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScVNnP-LK5sVwf9nE-S5lqGMyc8K4XTt1xjZlhYDBK_GY3pxQ/formResponse'

const ContactSchema = z.object({
  nombre: z.string().trim().min(1).max(100),
  telefono: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(150),
  interes: z.string().trim().max(150).optional().default(''),
  proyecto: z.string().trim().min(1).max(2000),
  // honeypot — must be empty
  website: z.string().max(0).optional().default(''),
})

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

        const body = new URLSearchParams({
          'entry.175636472': nombre,
          'entry.1103742791': telefono,
          'entry.4909386': email,
          'entry.1689247405': interes || '',
          'entry.2050298893': proyecto,
          'entry.913101827': 'Web promatden.com — Cotización',
          'entry.1004263192': new Date().toISOString().slice(0, 10),
        })

        try {
          const res = await fetch(FORM_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body,
          })

          if (!res.ok) {
            console.error('Google Forms error (contact)', res.status)
            return new Response(
              JSON.stringify({ error: 'No se pudo enviar el formulario' }),
              { status: 502, headers: { 'Content-Type': 'application/json' } },
            )
          }
        } catch (err) {
          console.error('Google Forms fetch failed (contact)', err)
          return new Response(
            JSON.stringify({ error: 'No se pudo enviar el formulario' }),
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
