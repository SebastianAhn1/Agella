import { Fragment, useState } from 'react'
import { useContent } from '../i18n'
import Flag from './Flag'

/** DESIGN.md: global-nav(검정 44px) + sub-nav-frosted(52px, 오른쪽 고정 Primary CTA). 로고는 이미지 아이콘만 씁니다. */
export default function Header() {
  const c = useContent()
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="gnav">
        <div className="wrap gnav__bar">
          <a className="logo" href="#top" onClick={() => setOpen(false)} aria-label={c.ui.logoAria}>
            <img src={`${c.assetBase}logo.png`} srcSet={`${c.assetBase}logo.png 1x, ${c.assetBase}logo@3x.png 3x`} width="24" height="24" alt="Agella" />
          </a>

          <nav className={`nav${open ? ' is-open' : ''}`} aria-label={c.ui.navAria}>
            <div className="nav__links">
              {c.nav.map((n, i) => (
                <Fragment key={n.id}>
                  {i > 0 && <span className="nav__sep" aria-hidden="true">|</span>}
                  <a href={`#${n.id}`} onClick={() => setOpen(false)}>
                    {n.label}
                  </a>
                </Fragment>
              ))}
            </div>
            <div className="langs" role="group" aria-label={c.ui.langAria}>
              {c.langLinks.map((l) => (
                <a
                  key={l.lang}
                  href={l.href}
                  hrefLang={l.lang}
                  lang={l.lang}
                  className={l.lang === c.lang ? 'is-on' : ''}
                  aria-current={l.lang === c.lang ? 'true' : undefined}
                  aria-label={l.label}
                  title={l.label}
                >
                  <Flag lang={l.lang} />
                </a>
              ))}
            </div>
          </nav>

          <button
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? c.ui.menuClose : c.ui.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className="subnav">
        <div className="wrap subnav__bar">
          <span className="subnav__title">{c.site.brandSub}</span>
          <a className="btn btn--primary" href="#inquiry">{c.ui.sampleCta}</a>
        </div>
      </div>
    </header>
  )
}
