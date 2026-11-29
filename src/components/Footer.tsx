import { useContent } from '../i18n'
import type { FooterBlock } from '../i18n/types'

function Block({ b }: { b: FooterBlock }) {
  return (
    <div className="fblock">
      <span className="fblock__label">{b.label}</span>
      <strong>{b.name}</strong>
      <ul>
        {b.rows.map((r) => (
          <li key={r.label}>
            <span>{r.label}</span>
            {r.href ? (
              <a href={r.href} {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{r.text}</a>
            ) : (
              <span className="fblock__text">{r.text}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { site, footer } = useContent()
  return (
    <footer className="footer">
      <div className="wrap">
        {footer.blocks ? (
          footer.blocks.map((b) => (
            <div key={b.name} className="footer__dist">
              <Block b={b} />
            </div>
          ))
        ) : (
          <div className="footer__row">
            <div>
              <strong>{site.company}</strong>
              <p>“Solution For The Earth”</p>
            </div>
            <div>
              <p>{site.contactName}</p>
              <p>
                {site.contacts.map((ct, i) => (
                  <span key={ct.text}>
                    {i > 0 && ' · '}
                    <a href={ct.href} {...(ct.href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{ct.text}</a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        )}
        <p className="footer__disc">{footer.disclaimer}</p>
        <p className="footer__copy">{footer.copy}</p>
      </div>
    </footer>
  )
}
