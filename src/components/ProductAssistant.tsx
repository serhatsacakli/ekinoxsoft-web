import { useEffect, useState } from 'react'
import { language, localize } from '../language'
import './ProductAssistant.css'

type Answer = { answer: string; sources: { title: string; path: string }[] }
const endpoint = '/api/product-assistant'
const sourcePath = /^\/(?:en\/)?(?:erp|projects|production|pricing|contact)$/

export default function ProductAssistant() {
  const [enabled, setEnabled] = useState(false)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState<Answer>()
  const [error, setError] = useState('')
  useEffect(() => {
    const abort = new AbortController()
    fetch(endpoint, { signal: abort.signal }).then(async response => {
      if (response.ok && (await response.json()).enabled === true) setEnabled(true)
    }).catch(() => {})
    return () => abort.abort()
  }, [])
  if (!enabled) return null

  const title = localize('Ürün asistanı', 'Product assistant')
  return <aside className="product-assistant" aria-label={title}>
    {open && <section id="product-assistant-panel">
      <h2>{title}</h2>
      <p>{localize('ERP, üretim yönetimi, projeler veya paketler hakkında bir soru sorun.', 'Ask about ERP, production, projects or plans.')}</p>
      <form onSubmit={async event => {
        event.preventDefault()
        if (busy || question.trim().length < 3) return
        setBusy(true)
        setResult(undefined)
        setError('')
        try {
          const response = await fetch(endpoint, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question, language }),
          })
          if (response.status === 429) {
            setError(localize('Asistan şu anda meşgul. Biraz sonra tekrar deneyin.', 'The assistant is busy. Please try again shortly.'))
          } else if (!response.ok) {
            throw new Error('Request failed')
          } else {
            setResult(await response.json() as Answer)
          }
        } catch {
          setError(localize('Yanıt alınamadı. Tekrar deneyebilir veya demo talep edebilirsiniz.', 'No answer was available. Try again or request a demo.'))
        } finally {
          setBusy(false)
        }
      }}>
        <label>{localize('Sorunuz', 'Your question')}
          <textarea value={question} onChange={event => setQuestion(event.target.value)} maxLength={600} required />
        </label>
        <button className="button" disabled={busy || question.trim().length < 3}>
          {busy ? localize('Yanıt hazırlanıyor…', 'Preparing answer…') : localize('Sor', 'Ask')}
        </button>
      </form>
      <div className="product-answer" role="status">
        {error || result?.answer}
        {!!result?.sources.length && <ol aria-label={localize('Kaynaklar', 'Sources')}>
          {result.sources.map((source, i) => sourcePath.test(source.path)
            ? <li key={source.path + i}><a href={source.path}>{source.title}</a></li> : null)}
        </ol>}
      </div>
      <a href={localize('/contact', '/en/contact')}>{localize('Demo talep edin', 'Request a demo')}</a>
    </section>}
    <button type="button" className="button" aria-expanded={open} aria-controls="product-assistant-panel"
      onClick={() => setOpen(value => !value)}>{open ? localize('Asistanı kapat', 'Close assistant') : title}</button>
  </aside>
}
