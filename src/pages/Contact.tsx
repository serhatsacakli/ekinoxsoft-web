import { localize } from '../language'
import { useState } from 'react'
import { usePageLocation } from '../usePageLocation'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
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
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <label>
          {localize("Ad Soyad", "Full name")}
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          {localize("E-posta", "Email")}
          <input required name="email" type="email" autoComplete="email" />
        </label>
        <label>
          {localize("Mesajınız", "Your message")}
          <textarea required name="message" placeholder={isAI ? localize("Hangi veri veya iş süreçlerinde yapay zekâ desteği istiyorsunuz?", "Which data or workflows would you like AI to support?") : localize("İhtiyacınızı kısaca anlatın.", "Briefly describe what you need.")} rows={4} />
        </label>
        <button className="button" type="submit">{localize("Demo talep et", "Request a demo")}</button>
        <p className="form-message" role="status">
          {submitted ? localize("Form önizleme modunda. Mesajınız gönderilmedi.", "This form is in preview mode. Your message was not sent.") : localize("Bu form şu anda önizleme modunda.", "This form is currently in preview mode.")}
        </p>
      </form>
    </section>
  )
}
