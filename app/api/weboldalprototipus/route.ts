import { Resend } from 'resend'

export const runtime = 'nodejs'


type MetaLeadEvent = { eventId: string; userAgent: string; pageUrl: string; clientIp?: string }

async function sendMetaLeadEvent({ eventId, userAgent, pageUrl, clientIp }: MetaLeadEvent) {
  const datasetId = process.env.META_CAPI_DATASET_ID
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN
  if (!datasetId || !accessToken) return

  const endpoint = new URL(`https://graph.facebook.com/v25.0/${encodeURIComponent(datasetId)}/events`)
  endpoint.searchParams.set('access_token', accessToken)
  const payload = {
    data: [{
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId,
      action_source: 'website',
      event_source_url: pageUrl,
      user_data: { client_user_agent: userAgent, ...(clientIp ? { client_ip_address: clientIp } : {}) },
    }],
    ...(process.env.META_CAPI_TEST_EVENT_CODE ? { test_event_code: process.env.META_CAPI_TEST_EVENT_CODE } : {}),
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    })
    const result = await response.json().catch(() => null) as {
      events_received?: unknown
      error?: { code?: unknown; error_subcode?: unknown; message?: unknown }
    } | null

    if (!response.ok) {
      const apiError = result?.error
      console.error('[meta-capi] Lead event was rejected:', JSON.stringify({
        status: response.status,
        code: typeof apiError?.code === 'number' ? apiError.code : undefined,
        error_subcode: typeof apiError?.error_subcode === 'number' ? apiError.error_subcode : undefined,
        message: typeof apiError?.message === 'string' ? apiError.message.slice(0, 240) : undefined,
      }))
      return
    }

    console.info('[meta-capi] Lead event accepted:', JSON.stringify({
      events_received: typeof result?.events_received === 'number' ? result.events_received : undefined,
      has_client_ip: Boolean(clientIp),
    }))
  } catch {
    console.error('[meta-capi] Lead event could not be sent')
  }
}

const clean = (value: unknown, limit: number) =>
  typeof value === 'string'
    ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit)
    : ''

const json = (body: Record<string, boolean | string>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return json({ error: 'invalid_origin' }, 403)
    } catch {
      return json({ error: 'invalid_origin' }, 403)
    }
  }

  let body: Record<string, unknown>
  try {
    body = await request.json() as Record<string, unknown>
  } catch {
    return json({ error: 'invalid_request' }, 400)
  }

  if (clean(body.website, 200)) return json({ ok: true })
  const business = clean(body.business, 160)
  const currentPresence = clean(body.current_presence, 2048)
  const goal = clean(body.goal, 3000)
  const legacyContact = clean(body.contact, 300)
  const legacyEmail = legacyContact.match(/[^\s,;<>]+@[^\s,;<>]+\.[^\s,;<>]+/)?.[0] ?? ''
  const legacyPhone = legacyContact.match(/\+?\d[\d\s().-]{5,}\d/)?.[0] ?? ''
  const contactName = clean(body.contact_name, 120) || clean(legacyContact.replace(legacyEmail, '').replace(legacyPhone, ''), 120)
  const contactEmail = clean(body.contact_email, 254) || legacyEmail
  const contactPhone = clean(body.contact_phone, 32) || legacyPhone
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
  const phoneDigits = contactPhone.replace(/\D/g, '')
  const validPhone = /^\+?[\d\s().-]+$/.test(contactPhone) && phoneDigits.length >= 7 && phoneDigits.length <= 15

  if (!business || !currentPresence || !goal || !contactName) return json({ error: 'missing_fields' }, 400)
  if (!validEmail && !validPhone) return json({ error: 'missing_contact_method' }, 400)
  try {
    const url = new URL(currentPresence)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return json({ error: 'invalid_url' }, 400)
  } catch {
    return json({ error: 'invalid_url' }, 400)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[prototype-lead] RESEND_API_KEY is not configured')
    return json({ error: 'not_configured' }, 503)
  }

  const replyTo = validEmail ? contactEmail : undefined
  const text = [
    'Új weboldal-prototípus jelentkezés',
    '',
    `Vállalkozás: ${business}`,
    `Jelenlegi oldal: ${currentPresence}`,
    '',
    'Cél az új weboldallal:',
    goal,
    '',
    `Név: ${contactName}`,
    `E-mail-cím: ${contactEmail || 'nincs megadva'}`,
    `Telefonszám: ${contactPhone || 'nincs megadva'}`,
  ].join('\n')

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: 'Kiszely Marketing <idopont@kiszelymarketing.com>',
      to: ['tamas@kiszelymarketing.com'],
      ...(replyTo ? { replyTo } : {}),
      subject: `Új prototípus-jelentkezés – ${business}`,
      text,
    })
    if (error) {
      console.error('[prototype-lead] Resend rejected the message:', error.message)
      return json({ error: 'email_send_failed' }, 502)
    }
    if (body.measurement_consent === true && process.env.META_CAPI_ACCESS_TOKEN && process.env.META_CAPI_DATASET_ID) {
      const eventId = clean(body.event_id, 36)
      const userAgent = request.headers.get('user-agent')
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(eventId) && userAgent) {
        const clientIp = (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0] ?? '').trim()
        const isValidIp = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|[0-9a-fA-F:]{3,45})$/.test(clientIp)
        await sendMetaLeadEvent({ eventId, userAgent, pageUrl: new URL('/weboldalprototipus/', request.url).href, ...(isValidIp ? { clientIp } : {}) })
      }
    }
    return json({ ok: true })
  } catch {
    console.error('[prototype-lead] Email submission failed')
    return json({ error: 'email_send_failed' }, 502)
  }
}
