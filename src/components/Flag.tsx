import type { Lang } from '../i18n'

// 별 모양(베트남·미국 국기용) 꼭짓점 좌표 계산
function star(cx: number, cy: number, R: number, r: number) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? R : r
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

const trigram = (x: number, y: number, rot: number, broken: boolean[]) => (
  <g transform={`rotate(${rot} ${x} ${y})`} fill="#111">
    {broken.map((b, i) =>
      b ? (
        <g key={i}>
          <rect x={x - 3} y={y - 2 + i * 2} width="2.4" height="1" />
          <rect x={x + 0.6} y={y - 2 + i * 2} width="2.4" height="1" />
        </g>
      ) : (
        <rect key={i} x={x - 3} y={y - 2 + i * 2} width="6" height="1" />
      ),
    )}
  </g>
)

/** 언어 전환용 국기 아이콘 (한국·미국·베트남). 이미지 파일 없이 코드로 그려 어떤 기기에서도 같게 보입니다. */
export default function Flag({ lang }: { lang: Lang }) {
  if (lang === 'ko') {
    return (
      <svg viewBox="0 0 36 24" width="26" height="17" aria-hidden="true" focusable="false">
        <rect width="36" height="24" fill="#fff" />
        <g transform="rotate(-33.7 18 12)">
          <path d="M12 12a6 6 0 0 1 12 0z" fill="#cd2e3a" />
          <path d="M12 12a6 6 0 0 0 12 0z" fill="#0047a0" />
          <circle cx="15" cy="12" r="3" fill="#cd2e3a" />
          <circle cx="21" cy="12" r="3" fill="#0047a0" />
        </g>
        {trigram(6.6, 5.2, -33.7, [false, false, false])}
        {trigram(29.4, 18.8, -33.7, [true, true, true])}
        {trigram(29.4, 5.2, 33.7, [true, false, true])}
        {trigram(6.6, 18.8, 33.7, [false, true, false])}
      </svg>
    )
  }
  if (lang === 'en') {
    return (
      <svg viewBox="0 0 36 24" width="26" height="17" aria-hidden="true" focusable="false">
        <rect width="36" height="24" fill="#fff" />
        {[0, 2, 4, 6].map((i) => (
          <rect key={i} y={(i * 24) / 7} width="36" height={24 / 7} fill="#b22234" />
        ))}
        <rect width="15.5" height={(24 / 7) * 4} fill="#3c3b6e" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle key={`${r}${c}`} cx={2.6 + c * 3.6 + (r % 2) * 1.8} cy={2.4 + r * 3.7} r="0.8" fill="#fff" />
          )),
        )}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 24" width="26" height="17" aria-hidden="true" focusable="false">
      <rect width="36" height="24" fill="#da251d" />
      <polygon points={star(18, 12.6, 7.4, 2.9)} fill="#ffcd00" />
    </svg>
  )
}
