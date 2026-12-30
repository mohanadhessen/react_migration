import styles from './DesktopHero.module.css'
import heroImage from '../../../../../../assets/mark-potterton-sNVkn3507Oo-unsplash.jpg'
import projectsCard from '../../assets/projects-completed.svg'
import revenueCard from '../../assets/revenue.svg'
import successRateCard from '../../assets/success-rate.svg'

function DesktopHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <div className={styles.heroTextContainer}>
          <h1 className={styles.slogan}>
            build your project<br /><span className={styles.whiteSloganLine}>in months not years,</span><br /><span>without fear</span>
          </h1>
          <p className={styles.heroSubText}>
            Stop wasting time searching, planning, and verifying. Let us do the work for you.
            We research, develop, and validate your project ideas before you invest in building them.
            Already running a business? We help you improve operations, manage resources, and take your business to the next level.
          </p>
        </div>
        <button className={styles.mainBtn}>Request a Free Consultation</button>
        <div className={styles.proof}>
          <div className={styles.experience}>
            <span className={styles.proofHeader}>3<span className={styles.plus}>+</span></span>
            <span className={styles.proofSubText}>Years of Experience</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.clients}>
            <span className={styles.proofHeader}>250<span className={styles.plus}>+</span></span>
            <span className={styles.proofSubText}>Satisfied Clients</span>
          </div>
        </div>
      </div>
      <div className={styles.right}>
        <img className={styles.heroImage} src="https://images.unsplash.com/photo-1598369614922-3ea37bd4e3f9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Project planning and construction" />
        <img className={styles.projectsCard} src={projectsCard} alt="450 projects completed" />
        <img className={styles.revenueCard} src={revenueCard} alt="Your Profit" />
        <img className={styles.successRateCard} src={successRateCard} alt="90% success rate" />
      </div>
    </section>
  )
}

export default DesktopHero
