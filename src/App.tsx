import Header from './components/Header'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Usage from './components/Usage'
import Cost from './components/Cost'
import Cases from './components/Cases'
import Safety from './components/Safety'
import Faq from './components/Faq'
import Video from './components/Video'
import Inquiry from './components/Inquiry'
import Footer from './components/Footer'
import StickyBar from './components/StickyBar'
import { useContent } from './i18n'

export default function App() {
  const c = useContent()
  return (
    <>
      <a className="skip" href="#main">{c.ui.skip}</a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <Usage />
        <Cost />
        <Cases />
        <Safety />
        <Faq />
        <Video />
        <Inquiry />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
