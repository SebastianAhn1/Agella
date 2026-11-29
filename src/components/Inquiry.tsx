import { useMemo, useRef, useState, type FormEvent } from 'react'
import { useContent } from '../i18n'
import type { Content } from '../i18n/types'
import { submitInquiry, type Inquiry as InquiryData, type InquiryType } from '../lib/submitInquiry'

type Errors = Partial<Record<'organization' | 'name' | 'contact' | 'title' | 'message', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// 국가번호가 붙은 해외 번호도 받을 수 있도록 숫자 8~15자리를 허용합니다.
const isPhone = (s: string) => {
  const d = s.replace(/[^\d]/g, '')
  return d.length >= 8 && d.length <= 15
}

function addressOf(c: Content, message: string): string | null {
  const label = c.inquiry.addressLabel
  const i = message.indexOf(label)
  if (i < 0) return null
  return message.slice(i + label.length).split('\n')[0].trim()
}

function validate(c: Content, v: InquiryData): Errors {
  const q = c.inquiry
  const e: Errors = {}
  if (!v.organization.trim()) e.organization = q.errOrg
  if (!v.name.trim()) e.name = q.errName
  const ct = v.contact.trim()
  if (!ct) e.contact = q.errContactEmpty
  else if (!EMAIL_RE.test(ct) && !isPhone(ct)) e.contact = q.errContactFormat
  if (!v.title.trim()) e.title = q.errTitle
  if (v.message.trim().length < 5) e.message = q.errMessage
  else if (v.type === 'sample') {
    const addr = addressOf(c, v.message)
    if (addr !== null && addr.length < 5) e.message = q.errAddress
  }
  return e
}

export default function Inquiry() {
  const c = useContent()
  const q = c.inquiry

  const empty = useMemo<InquiryData>(
    () => ({ organization: '', name: '', contact: '', type: 'sample', title: q.titleSample, message: q.sampleTemplate }),
    [q],
  )
  const [v, setV] = useState<InquiryData>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<null | 'endpoint' | 'mailto'>(null)
  const [fail, setFail] = useState('')
  const honey = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const set = <K extends keyof InquiryData>(k: K, val: InquiryData[K]) => {
    setV((p) => ({ ...p, [k]: val }))
    if (errors[k as keyof Errors]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  // 버튼을 누르면 제목이 바뀌고, 샘플 요청이면 세부사항에 주소 입력 안내 양식이 채워집니다.
  const setType = (t: InquiryType) => {
    setV((p) => {
      const untouched = !p.message.trim() || p.message === q.sampleTemplate
      return {
        ...p,
        type: t,
        title: t === 'sample' ? q.titleSample : q.titleProduct,
        message: untouched ? (t === 'sample' ? q.sampleTemplate : '') : p.message,
      }
    })
    setErrors((p) => ({ ...p, title: undefined, message: undefined }))
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (sending) return
    if (honey.current?.value) return // 스팸 방지용 숨김 칸
    const errs = validate(c, v)
    setErrors(errs)
    setFail('')
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setSending(true)
    const r = await submitInquiry(c, {
      ...v,
      organization: v.organization.trim(),
      name: v.name.trim(),
      contact: v.contact.trim(),
      title: v.title.trim(),
      message: v.message.trim(),
    })
    setSending(false)
    if (r.ok) setDone(r.mode)
    else setFail(r.message)
  }

  if (done) {
    return (
      <section className="section section--dark" id="inquiry">
        <div className="wrap wrap--narrow">
          <div className="done" role="status">
            <span className="done__icon" aria-hidden="true">✓</span>
            <h2>{done === 'mailto' ? q.doneMailtoTitle : q.doneOkTitle}</h2>
            <p>{done === 'mailto' ? q.doneMailtoBody : q.doneOkBody}</p>
            <p className="done__contact">
              {c.site.contactName}
              {c.site.contacts.map((ct) => (
                <span key={ct.text}> · <a href={ct.href}>{ct.text}</a></span>
              ))}
            </p>
            <button className="btn btn--ghost" type="button" onClick={() => { setDone(null); setV(empty) }}>
              {q.another}
            </button>
          </div>
        </div>
      </section>
    )
  }

  const err = (k: keyof Errors) => (errors[k] ? <p className="err" id={`e-${k}`} role="alert">{errors[k]}</p> : null)
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined })
  const req = <em>{q.required}</em>

  return (
    <section className="section section--dark" id="inquiry">
      <div className="wrap inquiry__grid">
        <div className="inquiry__intro">
          <p className="eyebrow">{q.eyebrow}</p>
          <h2>{q.h2[0]}<br />{q.h2[1]}</h2>
          <p>{q.intro}</p>
          <ul className="steps steps--light">
            {q.steps.map((s) => (
              <li key={s.title}><b>{s.title}</b><span>{s.body}</span></li>
            ))}
          </ul>
          <p className="direct">
            {q.directTitle}<br />
            {c.site.contactName}
            {c.site.contacts.map((ct) => (
              <span key={ct.text}><br />{ct.label}: <a href={ct.href} {...(ct.href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{ct.text}</a></span>
            ))}
          </p>
        </div>

        <form className="form" ref={formRef} onSubmit={onSubmit} noValidate aria-label={q.formAria}>
          <fieldset className="type">
            <legend>{q.typeLegend}</legend>
            <div className="seg" role="radiogroup" aria-label={q.typeLegend}>
              {(['sample', 'product'] as InquiryType[]).map((t) => (
                <label key={t} className={v.type === t ? 'is-on' : ''}>
                  <input type="radio" name="type" value={t} checked={v.type === t} onChange={() => setType(t)} />
                  <span>{t === 'sample' ? q.typeSample : q.typeProduct}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="organization">{q.fOrg} {req}</label>
            <input id="organization" name="organization" autoComplete="organization" placeholder={q.fOrgPh} value={v.organization} onChange={(e) => set('organization', e.target.value)} {...aria('organization')} />
            {err('organization')}
          </div>

          <div className="field">
            <label htmlFor="name">{q.fName} {req}</label>
            <input id="name" name="name" autoComplete="name" placeholder={q.fNamePh} value={v.name} onChange={(e) => set('name', e.target.value)} {...aria('name')} />
            {err('name')}
          </div>

          <div className="field">
            <label htmlFor="contact">{q.fContact} {req}</label>
            <input id="contact" name="contact" autoComplete="email tel" inputMode="email" placeholder={q.fContactPh} value={v.contact} onChange={(e) => set('contact', e.target.value)} {...aria('contact')} />
            {err('contact')}
          </div>

          <div className="field">
            <label htmlFor="title">{q.fTitle} {req}</label>
            <input id="title" name="title" placeholder={v.type === 'sample' ? q.titleSample : q.titleProduct} value={v.title} onChange={(e) => set('title', e.target.value)} {...aria('title')} />
            {err('title')}
          </div>

          <div className="field">
            <label htmlFor="message">{q.fMessage} {req}</label>
            {v.type === 'sample' && <p className="hint">{q.sampleHint}</p>}
            <textarea id="message" name="message" rows={v.type === 'sample' ? 9 : 6} placeholder={q.messagePh} value={v.message} onChange={(e) => set('message', e.target.value)} {...aria('message')} />
            {err('message')}
          </div>

          {/* 스팸 방지: 사람에게는 보이지 않는 칸 */}
          <div className="hp" aria-hidden="true">
            <label>{q.honeyLabel}<input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          {fail && <p className="err err--box" role="alert">{fail}</p>}

          <button className="btn btn--cta btn--lg form__submit" type="submit" disabled={sending}>
            {sending ? q.sending : v.type === 'sample' ? q.submitSample : q.submitProduct}
          </button>
          <p className="form__note">{q.privacy}</p>
        </form>
      </div>
    </section>
  )
}
