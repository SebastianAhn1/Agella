import { useState } from 'react'
import { useContent } from '../i18n'

export default function Cases() {
  const { cases: k } = useContent()
  const [active, setActive] = useState(k.list[0].id)
  const c = k.list.find((x) => x.id === active) ?? k.list[0]

  return (
    <section className="section" id="cases">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{k.eyebrow}</p>
          <h2>{k.h2}</h2>
          <p className="lead">{k.lead}</p>
        </div>

        <div className="tabs" role="tablist" aria-label={k.tabsAria}>
          {k.list.map((x) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={x.id === active}
              aria-controls={`panel-${x.id}`}
              className={`tab${x.id === active ? ' is-on' : ''}`}
              onClick={() => setActive(x.id)}
            >
              {x.tab}
            </button>
          ))}
        </div>

        <div className="panel" role="tabpanel" id={`panel-${c.id}`} aria-labelledby={`tab-${c.id}`}>
          <div className="panel__head">
            <h3>{c.title}</h3>
            <span className="chip chip--green">{c.tag}</span>
          </div>
          <p className="panel__intro">{c.intro}</p>

          {c.cards && (
            <div className="grid grid--2 pcards">
              {c.cards.map((card) => (
                <div key={card.name} className="pcard">
                  <span className="ptag">{card.name}</span>
                  {card.rows.map((r) => (
                    <div key={r[0]} className="prow">
                      <b>{r[0]}</b>
                      <span>{r[1]} ({r[2]})</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {c.note && <p className="note">{c.note}</p>}

          {c.bullets && (
            <ul className="notes">
              {c.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
        </div>

        <div className="record">
          <h3 className="sub">{k.recordTitle}</h3>
          <p>{k.recordIntro}</p>
          <div className="scroll" tabIndex={0} role="region" aria-label={k.recordAria}>
            <table className="tbl">
              <thead>
                <tr>{k.recordHead.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {k.recordRows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((v, i, arr) => (
                      <td key={i} className={i === arr.length - 1 ? 'hl-col' : undefined}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">{k.recordNote}</p>
        </div>
      </div>
    </section>
  )
}
