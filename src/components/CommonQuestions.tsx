import { Link } from 'react-router-dom'
import { localize } from '../language'

const questions = {
  erp: [
    {
      question: localize('Stok takip programı ile ERP arasındaki fark nedir?', 'How does inventory software differ from ERP?'),
      answer: localize(
        'Stok takip programı depoya giren, çıkan ve rafta kalan ürünleri gösterir. Bir sipariş geldiğinde satın alma ve üretim ekiplerinin de aynı kayıttan çalışması gerekiyorsa ERP bu işleri bir araya getirir.',
        'Inventory software tracks what comes in, what goes out and what is left. ERP connects those records to orders, purchasing and production so each team works with the same figures.',
      ),
    },
    {
      question: localize('Excel yerine depo giriş çıkışlarını nasıl takip ederim?', 'How can I track stock movements without spreadsheets?'),
      answer: localize(
        'Örneğin sabah depoda 30 kutu var. Gün içinde 12 kutu geliyor, 8 kutu müşteriye gidiyor. Giriş ve çıkışları aynı ürün için kaydettiğinizde kalan 34 kutuyu satış ekibi de görebilir.',
        'Start with 30 boxes, receive 12 more and ship 8. Record both movements against the same item so sales can see the remaining 34 boxes too.',
      ),
    },
    {
      question: localize('Siparişi karşılayacak kadar ürün yoksa ne yaparım?', 'What if I have too little stock to fill an order?'),
      answer: localize(
        '50 adet sipariş aldığınızda depoda 35 adet varsa 15 adet eksik demektir. Ürünü dışarıdan alıyorsanız satın alma siparişini takip edin. Kendiniz üretiyorsanız eksik miktarı üretim planına ekleyin.',
        'If a customer orders 50 units and you have 35, you need 15 more. Track a purchase order if you buy them from a supplier, or add the missing units to your production plan.',
      ),
    },
    {
      question: localize('Küçük işletmem için hangi paketle başlamalıyım?', 'Which plan fits a small business?'),
      answer: localize(
        'Üç kişiye kadar stok ve satış siparişi takibi için Basic paketini inceleyin. Satın alma ve temel raporlar için Plus, üretim ve iş emri takibi için Pro paketine bakın.',
        'For up to three people tracking inventory and sales orders, start with Basic. Look at Plus for purchasing and reports or Pro for production and work orders.',
      ),
    },
  ],
  production: [
    {
      question: localize('Atölyem için üretim takip programı ne işe yarar?', 'How can production tracking software help my workshop?'),
      answer: localize(
        'Bir mobilya atölyesinde 10 masa siparişi aldığınızı düşünün. Kesim, montaj ve paketleme işlerini ayrı ayrı takip edebilirsiniz. Hangi masaların hazır olduğunu, hangilerinin montaj beklediğini ve teslim tarihini görebilirsiniz.',
        'Imagine a workshop with an order for ten tables. Track cutting, assembly and packing separately to see which tables are ready, which are waiting for assembly and when the order is due.',
      ),
    },
    {
      question: localize('İş emri nedir, nasıl takip edilir?', 'What is a work order and how do I track it?'),
      answer: localize(
        'İş emri, ekibe neyi, kaç adet ve hangi tarihe kadar yapacağını anlatan kayıttır. Örneğin cuma gününe kadar 40 kapak kesilecekse sorumlu ekibi ve tarihi kaydedin. Kesilen adetleri girdikçe kalan işi görebilirsiniz.',
        'A work order tells a team what to make, how many units to produce and when to finish. For 40 panels due by Friday, record the team and deadline, then enter finished quantities to track the rest.',
      ),
    },
    {
      question: localize('İmalata başlamadan önce hammadde yeter mi, nasıl anlarım?', 'How do I check whether I have enough raw materials?'),
      answer: localize(
        'Bir ürün için 2 metre kumaş gerekiyorsa 30 ürün için 60 metreye ihtiyacınız var. Depoda 45 metre varsa üretime başlamadan önce 15 metre daha almanız gerekir. Stok kaydını üretim planıyla karşılaştırarak eksikleri belirleyebilirsiniz.',
        'If each item needs two metres of fabric, 30 items require 60 metres. With 45 metres in stock, you need another 15. Compare your inventory with the production plan before work starts.',
      ),
    },
    {
      question: localize('Fabrika otomasyonu ile üretim programı aynı işi mi yapar?', 'Is factory automation the same as production software?'),
      answer: localize(
        'Makine otomasyonu, örneğin bir kesim makinesinin nasıl çalışacağını kontrol eder. Coreware’in üretim programıyla hangi siparişin kesileceğini, işi kimin yapacağını ve kaç parçanın tamamlandığını takip edersiniz.',
        'Machine automation controls how equipment such as a cutter operates. Coreware production software tracks the order to cut, the team responsible and the number of parts completed.',
      ),
    },
  ],
}

export default function CommonQuestions({ topic }: { topic: keyof typeof questions }) {
  const production = topic === 'production'
  return (
    <section className="container common-questions">
      <h2>{production
        ? localize('Üretim planlama ve atölye takibi', 'Production planning and workshop tracking')
        : localize('Stok, sipariş ve işletme otomasyonu', 'Inventory, orders and business automation')}</h2>
      {questions[topic].map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
      <div>
        {production
          ? <Link to="/erp">{localize('Stok ve sipariş takibini inceleyin', 'Explore inventory and order tracking')}</Link>
          : <Link to="/production">{localize('Üretim programını inceleyin', 'Explore production software')}</Link>}
        <Link to="/pricing">{localize('Paketleri karşılaştırın', 'Compare plans')}</Link>
      </div>
    </section>
  )
}
