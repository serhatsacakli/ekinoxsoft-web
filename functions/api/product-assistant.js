const json = (value, status = 200) => Response.json(value, {
  status, headers: { 'Cache-Control': 'no-store' },
})

function originConfig(env) {
  if (!env.PUBLIC_ASSISTANT_ORIGIN || !env.PUBLIC_ASSISTANT_SECRET) return null
  try {
    const url = new URL(env.PUBLIC_ASSISTANT_ORIGIN)
    if (url.protocol !== 'https:') return null
    return { url: new URL('/api/product-assistant', url), secret: env.PUBLIC_ASSISTANT_SECRET }
  } catch {
    return null
  }
}

export function onRequestGet({ env }) {
  return json({ enabled: !!originConfig(env) })
}

export async function onRequestPost({ request, env }) {
  const service = originConfig(env)
  if (!service) return json({ error: 'unavailable' }, 503)
  if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'origin' }, 403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return json({ error: 'content_type' }, 415)
  }

  let input
  try {
    const reader = request.body.getReader()
    const decoder = new TextDecoder()
    let bytes = 0
    let raw = ''
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 4096) {
        await reader.cancel()
        return json({ error: 'size' }, 413)
      }
      raw += decoder.decode(value, { stream: true })
    }
    input = JSON.parse(raw + decoder.decode())
  } catch {
    return json({ error: 'invalid' }, 400)
  }
  const question = typeof input?.question === 'string' ? input.question.trim() : ''
  if (question.length < 3 || question.length > 600) return json({ error: 'invalid' }, 400)

  try {
    const upstream = await fetch(service.url, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(50_000),
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + service.secret,
        'X-Public-Visitor': request.headers.get('CF-Connecting-IP') ?? '',
      },
      body: JSON.stringify({ question, language: input.language === 'en' ? 'en' : 'tr' }),
    })
    if (!upstream.ok) return json({ error: 'unavailable' }, upstream.status === 429 ? 429 : 503)
    const result = await upstream.json()
    if (typeof result?.answer !== 'string' || !Array.isArray(result.sources)) return json({ error: 'unavailable' }, 503)
    return json(result)
  } catch {
    return json({ error: 'unavailable' }, 503)
  }
}
