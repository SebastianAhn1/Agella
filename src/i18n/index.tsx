import { createContext, useContext, type ReactNode } from 'react'
import { ko } from './ko'
import { en } from './en'
import { vi } from './vi'
import type { Content, Lang } from './types'

export const CONTENT: Record<Lang, Content> = { ko, en, vi }

const Ctx = createContext<Content>(ko)

export function ContentProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Ctx.Provider value={CONTENT[lang]}>{children}</Ctx.Provider>
}

/** 현재 페이지 언어의 모든 문구를 돌려줍니다. */
export function useContent(): Content {
  return useContext(Ctx)
}

export type { Content, Lang }
