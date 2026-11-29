import { useContent } from '../i18n'

export default function Safety() {
  const c = useContent()
  const s = c.safety
  return (
    <section className="section section--tint" id="safety">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2>{s.h2}</h2>
        </div>

        <ul className="grid grid--3 evidence">
          {s.evidence.map((e) => (
            <li key={e.title} className="card evidence__card">
              <span className="evidence__label">{e.title}</span>
              <b>{e.big}</b>
              <p>{e.body}</p>
            </li>
          ))}
        </ul>

        <div className="explain">
          <h3>{s.explainTitle}</h3>
          {s.explain.map((t) => <p key={t}>{t}</p>)}
        </div>

        <h3 className="sub">{s.howTitle}</h3>
        <div className="keys">
          {s.key.map((k) => (
            <div key={k.title} className="key">
              <b>{k.title}</b>
              <span>{k.body}</span>
            </div>
          ))}
        </div>
        <ul className="notes">
          {s.list.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <h3 className="sub">{s.patentTitle}</h3>
        <div className="patents">
          {s.patents.map((p) => (
            <figure key={p.img}>
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                <img src={`${c.assetBase}${p.img}`} alt={p.caption} loading="lazy" width="900" height="900" />
              </a>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="note">{s.patentNote}</p>
      </div>
    </section>
  )
}
