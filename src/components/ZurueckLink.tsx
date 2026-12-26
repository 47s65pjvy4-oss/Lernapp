import { Link, type LinkProps } from 'react-router-dom'
import { useZurueck } from '../lib/verlauf'

/** Link zur übergeordneten Seite, der im Verlauf zurückgeht (siehe lib/verlauf). */
export function ZurueckLink({ to, ...rest }: Omit<LinkProps, 'to' | 'onClick'> & { to: string }) {
  const zurueck = useZurueck()
  return (
    <Link
      {...rest}
      to={to}
      onClick={(e) => {
        // „/“ leitet nur weiter; in neuem Tab öffnen bleibt möglich.
        if (to === '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        zurueck(to)
      }}
    />
  )
}
