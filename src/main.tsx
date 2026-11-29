import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ContentProvider, type Lang } from './i18n'
import './theme.css'

// 각 언어 페이지(index.html, en/index.html, vi/index.html)의 #root 에 data-lang 으로 언어를 지정합니다.
const root = document.getElementById('root')!
const lang = (root.dataset.lang as Lang | undefined) ?? 'ko'

createRoot(root).render(
  <StrictMode>
    <ContentProvider lang={lang}>
      <App />
    </ContentProvider>
  </StrictMode>,
)
