import CommonQuestions from '../components/CommonQuestions'
import { localize } from '../language'
import { CalendarDays, ClipboardList, PackageCheck } from 'lucide-react'
import DetailGuide from '../components/DetailGuide'

const steps = [
  { icon: CalendarDays, title: localize("Üretimi planlayın", "Plan production"), description: localize("Hangi üründen kaç adet ve ne zaman üretileceğini belirleyin.", "Decide what to make, how many units you need and when.") },
  { icon: ClipboardList, title: localize("İşi ekibe verin", "Assign the work"), description: localize("Yapılacak işi, sorumlu ekibi ve kullanılacak malzemeleri kaydedin.", "Record the work, the team responsible and the materials needed.") },
  { icon: PackageCheck, title: localize("İlerlemeyi görün", "Track progress"), description: localize("Tamamlanan adetleri ve kalan işleri takip edin.", "See how many units are finished and what is left.") },
]

export default function Production() {
  return (
    <>
      <DetailGuide
        title={localize("Üretim Yönetimi", "Production Management")}
        intro={localize("Ne üreteceğinizi, ne kadar malzeme gerektiğini ve işin hangi aşamada olduğunu tek yerden takip edin.", "See what to make, how much material you need and how far along each job is, all in one place.")}
        exampleTitle={localize("Günlük işlerde nasıl kullanılır?", "How does it work day to day?")}
        example={localize("Örneğin cuma gününe kadar 100 parça üretmeniz gerekiyor. Önce malzemeyi kontrol eder, ardından yapılacak işi üretim ekibine atarsınız. Ekip 60 parçayı tamamladığında kalan 40 parçayı ve teslim tarihini aynı ekrandan görürsünüz.", "Say you need to make 100 parts by Friday. Check your materials, then assign the job to the production team. When 60 parts are finished, you can see the remaining 40 and the due date on the same screen.")}
        outcome={localize("Bir malzeme eksildiğinde veya iş geciktiğinde, ekibiniz hangi siparişin etkilendiğini görüp planı güncelleyebilir.", "If materials run low or a job falls behind, your team can see which order is affected and update the schedule.")}
        steps={steps}
      />
      <CommonQuestions topic="production" />
    </>
  )
}
