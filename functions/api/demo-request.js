const reply = (status, body) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store' },
})

const limits = { name: 120, email: 254, message: 3000 }
const plans = ['Basic', 'Plus', 'Pro', 'Extreme']

export async function onRequestPost({ request, env }) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return reply(403, { error: 'origin' })
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return reply(415, { error: 'content_type' })
  }

  let data
  try {
    const reader = request.body.getReader()
    const decoder = new TextDecoder('utf-8', { fatal: true })
    let size = 0
    let body = ''
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16384) {
        await reader.cancel()
        return reply(413, { error: 'size' })
      }
      body += decoder.decode(value, { stream: true })
    }
    data = JSON.parse(body + decoder.decode())
  } catch {
    return reply(400, { error: 'invalid' })
  }

  if (!data || Object.entries(limits).some(([field, limit]) =>
    typeof data[field] !== 'string' || !data[field].trim() || data[field].trim().length > limit
  ) || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/u.test(data.email.trim())) {
    return reply(400, { error: 'invalid' })
  }

  if (!env.RESEND_API_KEY || !env.DEMO_FROM_EMAIL || !env.DEMO_TO_EMAIL) {
    console.error('Demo email configuration is incomplete')
    return reply(503, { error: 'unavailable' })
  }

  const topic = data.service === 'ai' ? 'Coreware AI' : plans.includes(data.plan) ? data.plan : 'Genel'
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.DEMO_FROM_EMAIL,
        to: [env.DEMO_TO_EMAIL],
        reply_to: data.email.trim(),
        subject: '21/23 Coreware demo talebi · ' + topic,
        text: ['Ad Soyad: ' + data.name.trim(), 'E-posta: ' + data.email.trim(),
          'İlgi alanı: ' + topic, '', data.message.trim()].join('\n'),
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (response.ok && typeof (await response.json()).id === 'string') {
      return reply(200, { ok: true })
    }
    console.error('Demo email provider rejected request', response.status)
  } catch {
    console.error('Demo email provider request failed')
  }

  return reply(502, { error: 'delivery' })
}
