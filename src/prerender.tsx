import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { language } from './language'
export { pages, pageUrl } from './seo'
export { styles } from './styles'

export function render(path: string) {
  const basename = language === 'en' ? '/en/' : '/'
  return renderToString(
    <StaticRouter basename={basename} location={basename + path.slice(1)}>
      <App />
    </StaticRouter>,
  )
}
