import styles from './Home.module.css'
import Navbar from '../../layouts/navbar/Navbar'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import Hero from './section/hero/Hero'
import Accounting from './section/accounting/Accounting'
import Websites from './section/websites/Websites'
import Pricing from './section/pricing/Pricing'
import Partnership from './section/partnership/Partnership'
import FeasibilityStudy from './section/feasibility-study/FeasibilityStudy'
import Footer from './section/footer/Footer'




function Home() {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <main id="home" className={styles.home}>
        <Navbar />
        <Hero />
        <Partnership />
        <FeasibilityStudy />
        <Accounting />
        <Websites />
        <Footer />
      </main>
    </ReactLenis>
  )
}

export default Home
