import { useEffect, useState } from 'react'
import { useContent } from '../i18n'

/** 모바일 하단 고정 바: 빠른 연락(전화·메일·Zalo) / 샘플 요청 (문의 영역에 도달하면 숨김) */
export default function StickyBar() {
  const { site, ui } = useContent()
  const [hide, setHide] = useState(true)

  useEffect(() => {
    const inq = document.getElementById('inquiry')
    const onScroll = () => {
      const pastHero = window.scrollY > 420
      const rect = inq?.getBoundingClientRect()
      const atInquiry = !!rect && rect.top < window.innerHeight * 0.8
      setHide(!pastHero || atInquiry)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const external = site.quick.href.startsWith('http')
  return (
    <div className={`sticky${hide ? ' is-hidden' : ''}`} aria-hidden={hide}>
      <a
        className="sticky__link"
        href={site.quick.href}
        tabIndex={hide ? -1 : 0}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {site.quick.label}
      </a>
      <a className="btn btn--primary" href="#inquiry" tabIndex={hide ? -1 : 0}>{ui.sampleCta}</a>
    </div>
  )
}
