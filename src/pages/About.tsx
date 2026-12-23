import { localize } from '../language'
import { Boxes, Factory, FolderKanban } from 'lucide-react'
import DetailGuide from '../components/DetailGuide'

const steps = [
  { icon: Boxes, title: 'ERP', description: localize("Stok, sipariş ve satın alma bilgilerini bir araya getirir.", "Brings inventory, orders and purchasing together.") },
  { icon: Factory, title: localize("Üretim yönetimi", "Production management"), description: localize("Üretim planını ve işin hangi aşamada olduğunu gösterir.", "Shows the production schedule and the status of each job.") },
  { icon: FolderKanban, title: localize("Proje yönetimi", "Project management"), description: localize("Görevleri, sorumluları ve teslim tarihlerini takip eder.", "Tracks tasks, owners and deadlines.") },
]

export default function About() {
  return (
    <DetailGuide
      title={localize("Hakkımızda", "About us")}
      intro={localize("21/23 Coreware olarak işletmelerin stok, üretim ve proje işlerini düzenlemelerine yardımcı olan yazılımlar geliştiriyoruz.", "At 21/23 Coreware, we build software to help businesses organize inventory, production and project work.")}
      exampleTitle={localize("Nasıl bir ihtiyaca cevap veriyoruz?", "What does our software help with?")}
      example={localize("Örneğin satış ekibi bir sipariş aldığında depoda yeterli ürün olup olmadığını, üretim ekibi de kaç adet daha hazırlanması gerektiğini görmek ister. Bu bilgileri aynı yerde toplamak, ekiplerin güncel sayılarla çalışmasını kolaylaştırır.", "When sales takes an order, they need to know whether there is enough stock. Production needs to know how many more units to make. Keeping that information together helps both teams work from the same numbers.")}
      outcome={localize("İşletmenizin günlük işleyişine göre stok takibiyle başlayabilir, üretim veya proje yönetimini de değerlendirebilirsiniz.", "You can start with inventory tracking and explore production or project management as your needs grow.")}
      steps={steps}
    />
  )
}
