import type { Content, Lang } from '../i18n/types'

export type InquiryType = 'sample' | 'product'

export interface Inquiry {
  organization: string
  name: string
  contact: string
  type: InquiryType
  title: string
  message: string
}

/**
 * 문의 전송.
 * - 접수 주소가 설정되어 있으면 그 주소로 JSON POST (Formspree 등).
 *   · VITE_FORM_ENDPOINT        : 모든 언어 공통 주소
 *   · VITE_FORM_ENDPOINT_KO / _EN / _VI : 언어별로 다른 폼(다른 담당자 메일)으로 받고 싶을 때
 * - 설정되어 있지 않으면 작성자의 메일 앱을 열어(mailto) 내용이 채워진 메일을 보내도록 합니다.
 */
const env = import.meta.env
const ENDPOINTS: Record<Lang, string | undefined> = {
  ko: (env.VITE_FORM_ENDPOINT_KO as string | undefined)?.trim() || (env.VITE_FORM_ENDPOINT as string | undefined)?.trim(),
  en: (env.VITE_FORM_ENDPOINT_EN as string | undefined)?.trim() || (env.VITE_FORM_ENDPOINT as string | undefined)?.trim(),
  vi: (env.VITE_FORM_ENDPOINT_VI as string | undefined)?.trim() || (env.VITE_FORM_ENDPOINT as string | undefined)?.trim(),
}

export type SubmitResult = { ok: true; mode: 'endpoint' | 'mailto' } | { ok: false; message: string }

const typeLabel = (c: Content, t: InquiryType) => (t === 'sample' ? c.inquiry.typeSample : c.inquiry.typeProduct)

export function buildMailto(c: Content, v: Inquiry): string {
  const q = c.inquiry
  const subject = q.mailSubject(typeLabel(c, v.type), v.title)
  const body = [
    `${q.mailLines.type}: ${typeLabel(c, v.type)}`,
    `${q.mailLines.org}: ${v.organization}`,
    `${q.mailLines.name}: ${v.name}`,
    `${q.mailLines.contact}: ${v.contact}`,
    '',
    v.message,
  ].join('\n')
  return `mailto:${c.site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export async function submitInquiry(c: Content, v: Inquiry): Promise<SubmitResult> {
  const endpoint = ENDPOINTS[c.lang]
  if (!endpoint) {
    window.location.href = buildMailto(c, v)
    return { ok: true, mode: 'mailto' }
  }
  const k = c.inquiry.fieldKeys
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: c.inquiry.mailSubject(typeLabel(c, v.type), v.title),
        // 연락처가 이메일이면 ‘답장’ 주소로 쓰입니다 (알림 메일에서 답장을 누르면 문의자에게 바로 회신)
        ...(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.contact) ? { email: v.contact } : {}),
        language: c.lang,
        [k.type]: typeLabel(c, v.type),
        [k.org]: v.organization,
        [k.name]: v.name,
        [k.contact]: v.contact,
        [k.title]: v.title,
        [k.message]: v.message,
      }),
    })
    if (!res.ok) return { ok: false, message: c.inquiry.failServer }
    return { ok: true, mode: 'endpoint' }
  } catch {
    return { ok: false, message: c.inquiry.failNetwork }
  }
}
