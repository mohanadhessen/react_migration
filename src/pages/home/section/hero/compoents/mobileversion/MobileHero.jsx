import styles from './MobileHero.module.css'
import projectsCard from '../../assets/projects-completed.svg'
import revenueCard from '../../assets/revenue.svg'
import successRateCard from '../../assets/success-rate.svg'


function MobileHero() {
  return <section className={styles.mobileHero} >
    <div className={styles.topSection}>
      <img className={styles.heroImage} src="https://images.unsplash.com/photo-1598369614922-3ea37bd4e3f9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Project planning and construction" />
      <img className={styles.projectsCard} src={projectsCard} alt="450 projects completed" />
      <img className={styles.revenueCard} src={revenueCard} alt="Your Profit" />
      <img className={styles.successRateCard} src={successRateCard} alt="90% success rate" />


    </div>
    <div className={styles.bottomSection}>
      <h1 className={styles.moibleHeroHeader}>
        build your project<br />
        <span className={styles.whiteSloganLine}>in months not years,</span><br />
        <span>without fear</span>
      </h1>
      <p className={styles.moibleHeroSubText}>
        We test your idea before you invest. Already running? We improve your operations.
      </p>

      <button className={styles.mainBtn}>Request a Free Consultation</button>
      <div className={styles.proof}>
        <div className={styles.proofItem}>
          <span className={styles.proofHeader}>3<span className={styles.plus}>+</span></span>
          <span className={styles.proofSubText}>Years of Experience</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.proofItem}>
          <span className={styles.proofHeader}>250<span className={styles.plus}>+</span></span>
          <span className={styles.proofSubText}>Satisfied Clients</span>
        </div>
      </div>
    </div>
  </section>
}

export default MobileHero
