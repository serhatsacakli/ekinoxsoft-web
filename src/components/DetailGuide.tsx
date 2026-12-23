import { demoLabel } from '../language'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

type DetailGuideProps = {
  title: string
  intro: string
  exampleTitle: string
  example: string
  outcome: string
  steps: ReadonlyArray<{ icon: LucideIcon; title: string; description: string }>
}

export default function DetailGuide({ title, intro, exampleTitle, example, outcome, steps }: DetailGuideProps) {
  return (
    <section className="section-padding container detail-page erp-layout">
      <div className="erp-copy">
        <h1>{title}</h1>
        <p>{intro}</p>
        <h2>{exampleTitle}</h2>
        <p>{example}</p>
        <p>{outcome}</p>
        <Link className="button" to="/contact">{demoLabel}</Link>
      </div>
      <ul className="guide-steps">
        {steps.map(({ icon: Icon, title, description }) => (
          <li key={title}>
            <span className="guide-icon"><Icon size={23} aria-hidden="true" /></span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
