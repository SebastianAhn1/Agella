import { useState } from 'react'
import { useContent } from '../i18n'

/** "1:17" → 77초 */
function toSeconds(t: string) {
  return t.split(':').reduce((acc, n) => acc * 60 + Number(n), 0)
}

/**
 * 08 · 농장 적용 가이드(동영상)
 * 처음에는 썸네일만 보여 주고(페이지 속도·개인정보), 재생을 누르면 youtube-nocookie 플레이어를 불러옵니다.
 * 영상 ID가 비어 있는 언어에서는 섹션 자체를 그리지 않습니다.
 */
export default function Video() {
  const { video, lang } = useContent()
  const [start, setStart] = useState<number | null>(null)
  if (!video.id) return null

  const playing = start !== null
  const src =
    `https://www.youtube-nocookie.com/embed/${video.id}` +
    `?autoplay=1&rel=0&playsinline=1&hl=${lang}&start=${start ?? 0}`

  return (
    <section className="section section--tint" id="video">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">{video.eyebrow}</p>
          <h2>{video.h2}</h2>
          <p className="lead">{video.lead}</p>
        </div>

        <div className="video">
          <div className="video__frame">
            {playing ? (
              <iframe
                src={src}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button type="button" className="video__poster" onClick={() => setStart(0)} aria-label={`${video.play}: ${video.title}`}>
                <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                <span className="video__play" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="note video__note">{video.note}</p>

          <div className="video__chapters">
            <p className="video__label">{video.chaptersLabel}</p>
            <ul>
              {video.chapters.map((c) => (
                <li key={c.t}>
                  <button type="button" className="tab" onClick={() => setStart(toSeconds(c.t))}>
                    <span className="video__t">{c.t}</span> {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className="video__more">
            <a
              className="link"
              href={`https://youtu.be/${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {video.watchOn}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
