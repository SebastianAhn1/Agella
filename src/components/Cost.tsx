import { useMemo, useState } from 'react'
import { useContent } from '../i18n'

const round1 = (n: number) => Math.round(n * 10) / 10

export default function Cost() {
  const c = useContent()
  const k = c.cost
  const liters = useMemo(() => new Intl.NumberFormat(c.locale, { maximumFractionDigits: 2 }), [c.locale])

  const [water, setWater] = useState('10')
  const [ppm, setPpm] = useState(1)
  // 어떤 규모 버튼을 몇 번째(배수) 눌렀는지. null 이면 아직 고르지 않은 처음 상태입니다.
  const [pick, setPick] = useState<{ id: string; n: number } | null>(null)

  // 같은 버튼을 누를 때마다 1배 → 2배 → … → 최대 배수, 그다음 누르면 처음(1배)으로 돌아옵니다.
  const onPick = (id: string, tons: number) => {
    const n = pick?.id === id ? (pick.n >= k.scaleMax ? 1 : pick.n + 1) : 1
    setPick({ id, n })
    setWater(String(round1(tons * n)))
  }

  const result = useMemo(() => {
    const w = Math.max(0, parseFloat(water) || 0)
    const l = (w * 1000 * ppm) / c.stockPpm
    return { l, day: l * c.pricePerLiter, month: l * c.pricePerLiter * 30 }
  }, [water, ppm, c.stockPpm, c.pricePerLiter])

  return (
    <section className="section section--dark2" id="cost">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{k.eyebrow}</p>
          <h2>{k.h2}</h2>
          <p className="lead">
            {k.leadPre}<strong>{k.priceStrong}</strong>{k.leadPost}
          </p>
        </div>

        <div className="calc">
          <div className="calc__inputs">
            <div className="field">
              <label htmlFor="water">{k.water}</label>
              <input
                id="water"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={water}
                onChange={(e) => { setWater(e.target.value); setPick(null) }}
              />
            </div>
            <div className="field">
              <label htmlFor="ppm">{k.ppm}</label>
              <select id="ppm" value={ppm} onChange={(e) => setPpm(parseFloat(e.target.value))}>
                {k.ppmOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="presets">
            <span>{k.presetsTitle}</span>
            <div>
              {k.scales.map((s) => {
                const on = pick?.id === s.id
                const n = on ? pick.n : 1
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`pill${on ? ' is-on' : ''}`}
                    onClick={() => onPick(s.id, s.tons)}
                    title={s.hint}
                    aria-pressed={on}
                  >
                    {k.scaleLabel(s.id, n)} · {liters.format(round1(s.tons * n))} {c.unitTon}
                  </button>
                )
              })}
            </div>
            <small className="presets__tip">
              {k.presetTip}
              {pick && <b>{k.presetNow(pick.n)}</b>}
            </small>
          </div>

          <div className="calc__out" aria-live="polite">
            <div>
              <span>{k.outL}</span>
              <b>{liters.format(result.l)} L</b>
            </div>
            <div>
              <span>{k.outDay}</span>
              <b>{c.formatMoney(result.day)}</b>
            </div>
            <div className="is-main">
              <span>{k.outMonth}</span>
              <b>{c.formatMoney(result.month)}</b>
            </div>
          </div>
        </div>

        <p className="note">{k.note}</p>
      </div>
    </section>
  )
}
