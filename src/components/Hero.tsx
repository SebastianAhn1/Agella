import { useContent } from '../i18n'

/** 개념도: 물때로 좁아진 배관 vs 깨끗한 배관 (실제 사진이 아닌 설명용 그림) */
function PipeIllustration() {
  const { hero } = useContent()
  return (
    <figure className="pipe" aria-label={hero.pipeAria}>
      <svg viewBox="0 0 520 300" role="img" aria-labelledby="pipe-title pipe-desc">
        <title id="pipe-title">{hero.pipeTitle}</title>
        <desc id="pipe-desc">{hero.pipeDesc}</desc>
        <defs>
          <radialGradient id="gw" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#bfe9ff" />
            <stop offset="1" stopColor="#6cc3ec" />
          </radialGradient>
          <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2" fill="#8a6a3d" opacity=".55" />
            <circle cx="8" cy="8" r="1.6" fill="#5e4524" opacity=".5" />
          </pattern>
        </defs>

        <g transform="translate(135 150)">
          <circle r="108" fill="#cfd8d3" />
          <circle r="94" fill="#a47c45" />
          <circle r="94" fill="url(#dots)" />
          <circle r="34" fill="url(#gw)" />
          <path d="M-62 -48c14 6 22 22 18 38M50 -66c-8 14-4 30 8 40M-70 30c12-2 24 6 28 18M66 38c-12 2-22 12-24 24" stroke="#6b4f27" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".6" />
        </g>

        <g transform="translate(385 150)">
          <circle r="108" fill="#cfd8d3" />
          <circle r="94" fill="#e9eeeb" />
          <circle r="84" fill="url(#gw)" />
          <path d="M-40 -20c18-14 38-14 58 0" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".65" />
        </g>

        <path d="M258 150h8m-4-5 8 5-8 5" stroke="#9be38b" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <figcaption>
        <span><i className="dot dot--bad" />{hero.pipeBad}</span>
        <span><i className="dot dot--good" />{hero.pipeGood}</span>
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  const { hero } = useContent()
  const [a, em, b] = hero.h1
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {a}
          <br />
          {em}
          {b}
        </h1>
        <p className="hero__lead">{hero.lead}</p>
        <PipeIllustration />

        <ul className="trust" aria-label={hero.trustAria}>
          {hero.trust.map((t) => (
            <li key={t.big}>
              <strong>{t.big}</strong>
              <span>{t.small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
