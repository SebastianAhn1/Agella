import { useContent } from '../i18n'

export default function Problem() {
  const { problem: p } = useContent()
  return (
    <section className="section" id="problem">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2>{p.h2}</h2>
          <p className="lead">{p.lead}</p>
        </div>
        <ul className="grid grid--4 cards">
          {p.items.map((it, i) => (
            <li key={it.title} className="card card--problem">
              <span className="card__num" aria-hidden="true">{i + 1}</span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </ul>
        <div className="bridge">
          <p>{p.bridge}</p>
          <a className="link" href="#solution">{p.bridgeBtn}</a>
        </div>
      </div>
    </section>
  )
}
