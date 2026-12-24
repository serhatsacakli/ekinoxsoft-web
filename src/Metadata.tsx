import { language, localize } from './language'

import { origin, pages, pageUrl } from './seo'

export default function Metadata({ path }: { path: string }) {
  const entry = pages[path as keyof typeof pages]
  if (!entry) return <meta name="robots" content="noindex" />

  const title = entry[0] + ' | 21/23 Coreware'
  const description = entry[1]
  const canonical = pageUrl(path, language)
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="tr" href={pageUrl(path, 'tr')} />
      <link rel="alternate" hrefLang="en" href={pageUrl(path, 'en')} />
      <link rel="alternate" hrefLang="x-default" href={pageUrl(path, 'tr')} />
      <meta property="og:site_name" content="21/23 Coreware" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={localize('tr_TR', 'en_US')} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      {path !== '/ai' && <meta property="og:image" content={origin + '/erp-operations.png'} />}
      <meta name="twitter:card" content={path === '/ai' ? 'summary' : 'summary_large_image'} />
    </>
  )
}
