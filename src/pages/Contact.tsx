import { localize } from '../language'
import { useState } from 'react'
import { usePageLocation } from '../usePageLocation'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const searchParams = new URLSearchParams(usePageLocation().search)
  const isAI = searchParams.get('service') === 'ai'
  const plan = searchParams.get('plan')
  const selectedPlan = plan && /^(Basic|Plus|Pro|Extreme)$/u.test(plan) ? plan : null

  return (
    <section className="section-padding container detail-page contact-layout">
      <div>
        <h1>{localize("Demo talep edin", "Request a demo")}</h1>
        <p>{isAI ? localize('Coreware AI konseptini ve şirketinize özel kullanım senaryolarını birlikte değerlendirelim.', 'Let’s explore the Coreware AI concept and use cases for your business.') : selectedPlan ? localize(selectedPlan + ' planını işletmenizin ihtiyaçları üzerinden değerlendirelim.', 'See how the ' + selectedPlan + ' plan could work for your business.') : localize('İşletmenizin ihtiyaçlarını birlikte değerlendirelim.', 'Tell us what your business needs.')}</p>
      </div>
      <form
        className="contact-form"
        onSubmit={async (event) => {
          event.preventDefault()
          if (status === 'sending') return
          const form = event.currentTarget
          const fields = Object.fromEntries(new FormData(form))
          setStatus('sending')
          try {
            const response = await fetch('/api/demo-request', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...fields, service: isAI ? 'ai' : undefined, plan: selectedPlan }),
            })
            if (!response.ok || (await response.json()).ok !== true) throw new Error('Demo request failed')
            form.reset()
            setStatus('sent')
          } catch {
            setStatus('error')
          }
        }}
      >
        <label>
          {localize("Ad Soyad", "Full name")}
          <input required name="name" maxLength={120} autoComplete="name" />
        </label>
        <label>
          {localize("E-posta", "Email")}
          <input required name="email" maxLength={254} type="email" autoComplete="email" />
        </label>
        <label>
          {localize("Mesajınız", "Your message")}
          <textarea required name="message" maxLength={3000} placeholder={isAI ? localize("Hangi veri veya iş süreçlerinde yapay zekâ desteği istiyorsunuz?", "Which data or workflows would you like AI to support?") : localize("İhtiyacınızı kısaca anlatın.", "Briefly describe what you need.")} rows={4} />
        </label>
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? localize('Gönderiliyor…', 'Sending…') : localize('Demo talep et', 'Request a demo')}
        </button>
        <p className="form-message" role="status">
          {status === 'sent' && localize('Demo talebiniz alındı.', 'We received your demo request.')}
          {status === 'error' && localize('Talebiniz gönderilemedi. Lütfen tekrar deneyin.', 'Your request could not be sent. Please try again.')}
        </p>
      </form>
    </section>
  )
}
