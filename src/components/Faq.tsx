import { useContent } from '../i18n'

export default function Faq() {
  const { faq } = useContent()
  return (
    <section className="section" id="faq">
      <div className="wrap wrap--narrow">
        <div className="section__head">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2>{faq.h2}</h2>
        </div>
        <div className="faq">
          {faq.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="note">{faq.note}</p>
      </div>
    </section>
  )
}
