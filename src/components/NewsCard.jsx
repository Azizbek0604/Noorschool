import { Link } from 'react-router-dom'
import Media from './Media'

export default function NewsCard({ n, i }) {
  return (
    <Link className="nc" to="/yangiliklar" data-rv>
      <Media slot={`n${i}`} nolabel />
      <time>{n[0]}</time>
      <h3>{n[1]}</h3>
      <p className="muted">{n[2]}</p>
    </Link>
  )
}
