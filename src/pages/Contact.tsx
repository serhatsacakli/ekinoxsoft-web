export default function Contact() {
  return (
    <section className="section-padding container">
      <div className="eyebrow">LET'S TALK</div>
      <h1>Demo Talep Edin</h1>
      <p>İşletmenizin ihtiyaçlarını birlikte değerlendirelim.</p>

      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault()
          alert('Demo talebiniz alındı. Gönderim altyapısı sonraki aşamada bağlanacak.')
        }}
      >
        <label>
          Ad Soyad
          <input required placeholder="Adınız Soyadınız" />
        </label>
        <label>
          E-posta
          <input required type="email" placeholder="ornek@firma.com" />
        </label>
        <label>
          Mesajınız
          <textarea required placeholder="İhtiyacınızı kısaca anlatın." rows={4} />
        </label>
        <button className="button button-primary" type="submit">
          Demo Talep Et
        </button>
      </form>
    </section>
  )
}