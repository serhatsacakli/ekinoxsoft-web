import { localize } from '../language'
import { CalendarCheck, ListTodo, UsersRound } from 'lucide-react'
import DetailGuide from '../components/DetailGuide'

const steps = [
  { icon: ListTodo, title: localize("İşi parçalara ayırın", "Break down the work"), description: localize("Yapılacak işleri tek bir listede toplayın.", "Put all the tasks in one list.") },
  { icon: UsersRound, title: localize("Sorumluları belirleyin", "Assign tasks"), description: localize("Her görevi bir ekip üyesine atayın ve teslim tarihi ekleyin.", "Give each task an owner and a due date.") },
  { icon: CalendarCheck, title: localize("Teslimi takip edin", "Track deadlines"), description: localize("Tamamlanan ve geciken işleri görün.", "See what is complete and what is overdue.") },
]

export default function Projects() {
  return (
    <DetailGuide
      title={localize("Proje Yönetimi", "Project Management")}
      intro={localize("Bir projede kimin ne yapacağını, hangi işin bittiğini ve sırada ne olduğunu tek yerden görün.", "See who is doing what, what is finished and what comes next in one place.")}
      exampleTitle={localize("Günlük işlerde nasıl kullanılır?", "How does it work day to day?")}
      example={localize("Örneğin yeni bir mağaza açıyorsunuz. Tabela siparişi, raf kurulumu ve ürünlerin yerleştirilmesi için ayrı görevler oluşturursunuz. Her göreve bir sorumlu ve teslim tarihi eklersiniz.", "Say you are opening a shop. Create separate tasks for ordering signage, installing shelves and putting products on display. Give each task an owner and a due date.")}
      outcome={localize("Raf kurulumu gecikirse, ürün yerleştirme tarihini güncelleyebilirsiniz. Ekibiniz planın son hâlini aynı ekrandan görür.", "If shelf installation runs late, you can move the product display date. Everyone sees the updated schedule on the same screen.")}
      steps={steps}
    />
  )
}
