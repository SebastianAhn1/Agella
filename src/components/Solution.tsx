import { useContent } from '../i18n'

export default function Solution() {
  const { solution: s } = useContent()
  return (
    <section className="section section--tint" id="solution">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2>{s.h2}</h2>
          <p className="lead">{s.lead}</p>
        </div>

        <ul className="grid grid--4 cards">
          {s.features.map((f) => (
            <li key={f.title} className="card">
              <span className="tick" aria-hidden="true">✓</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>

        <h3 className="sub">{s.compareTitle}</h3>
        <div className="scroll" tabIndex={0} role="region" aria-label={s.compareAria}>
          <table className="tbl">
            <thead>
              <tr>
                {s.compare.head.map((h, i) => (
                  <th key={i} className={i === 1 ? 'hl-col' : ''}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.compare.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((cell, i) => (
                    <td key={i} className={i === 0 ? 'hl-col' : ''}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">{s.compare.note}</p>
      </div>
    </section>
  )
}
