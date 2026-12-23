import CommonQuestions from '../components/CommonQuestions'
import { Link } from 'react-router-dom'
import { demoLabel, localize } from '../language'

export default function ERP() {
  return (
    <>
      <section className="section-padding container detail-page erp-layout">
        <div className="erp-copy">
          <h1>{localize('ERP Çözümleri', 'ERP Solutions')}</h1>
          <p>{localize(
            'ERP, işletmenizin günlük işlerini tek bir yerde toplamanızı sağlayan bir yazılımdır. Elinizde kaç ürün kaldığını, müşterilerinizin hangi siparişleri verdiğini ve hangi ürünleri yeniden almanız gerektiğini aynı sistemden takip edebilirsiniz.',
            'ERP software brings your day-to-day business operations into one place. You can see what is in stock, what customers have ordered and which items you need to buy again.',
          )}</p>

          <h2>{localize('Günlük işlerde nasıl kullanılır?', 'How does it work day to day?')}</h2>
          <p>{localize(
            'Örneğin bir müşteri 20 ürün sipariş ettiğinde, önce depoda yeterli ürün olup olmadığına bakarsınız. Ürünler gönderildikçe kalan miktarı takip edebilirsiniz. Stok azaldığında hangi üründen ne kadar almanız gerektiğini görür, verdiğiniz siparişin durumunu da aynı yerden izlersiniz.',
            'If a customer orders 20 items, start by checking whether you have enough stock. As you ship the items, you can track what is left. When stock runs low, see how much to reorder and track the purchase order in the same place.',
          )}</p>
          <p>{localize(
            'Depo, satış ve satın alma ekipleri aynı kayıtlar üzerinden çalışır. Böylece bir siparişin durumunu öğrenmek veya stok sayısını kontrol etmek için farklı dosyalara bakmanız gerekmez.',
            'Warehouse, sales and purchasing teams work from the same records, so you can check an order or stock count without looking through separate files.',
          )}</p>
          <Link className="button" to="/contact">{demoLabel}</Link>
        </div>
        <div className="erp-visuals">
          <div className="erp-photo">
            <img src="/erp-operations.png" alt={localize('Depo raflarındaki ürünleri tabletle kontrol eden çalışan', 'Warehouse worker using a tablet to check stock on the shelves')} />
          </div>
          <div className="erp-photo erp-photo-dispatch">
            <img src="/erp-operations.png" alt={localize('Gönderime hazırlanan paketin sipariş bilgilerini tabletten kontrol eden çalışan', 'Worker checking order details on a tablet beside a parcel ready for shipping')} />
          </div>
        </div>
      </section>
      <CommonQuestions topic="erp" />
    </>
  )
}
