import { useContent } from '../i18n'

export default function Usage() {
  const { usage: u } = useContent()
  return (
    <section className="section" id="usage">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{u.eyebrow}</p>
          <h2>{u.h2}</h2>
          <p className="lead">{u.lead}</p>
        </div>

        <ul className="grid grid--2 usage">
          {u.zones.map((z) => (
            <li key={z.zone} className="card usage__card">
              <div className="usage__head">
                <h3>{z.zone}</h3>
                <span className="chip">{z.state}</span>
              </div>
              <p className="usage__ppm">{z.ppm}</p>
              <dl>
                <div><dt>{u.labels.how}</dt><dd>{z.how}</dd></div>
                <div><dt>{u.labels.amount}</dt><dd>{z.amount}</dd></div>
                <div><dt>{u.labels.goal}</dt><dd>{z.goal}</dd></div>
              </dl>
            </li>
          ))}
        </ul>

        <ul className="notes">
          {u.notes.map((n) => <li key={n}>{n}</li>)}
        </ul>

        <h3 className="sub">{u.timelineTitle}</h3>
        <ol className="steps">
          {u.timeline.map((t) => (
            <li key={t.when}>
              <b>{t.when}</b>
              <span>{t.what}</span>
            </li>
          ))}
        </ol>
        <p className="note">{u.timelineNote}</p>
      </div>
    </section>
  )
}
