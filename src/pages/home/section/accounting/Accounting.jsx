import styles from './Accounting.module.css'
import Toggle from '../../../../components/toggle/Toggle'
import Plan from '../../../../components/plan/Plan'
import { useEffect, useState } from 'react'
import { plans as loadPlans } from '../../../../hooks/plans'
import PlanSkeleton from './components/PlanSkeleton/PlanSkeleton'

const savingsArrow = (
  <svg className={styles.savingsArrow} height="1.2em" viewBox="0 0 674 224" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M580.883 102.228C573.415 101.989 565.979 101.87 558.518 101.5C544.837 100.858 534.2 109.48 533.683 121.768C533.218 133.61 541.061 140.254 556.582 139.843C576.442 139.304 596.302 137.472 616.165 137.104C626.811 136.922 637.538 139.95 648.042 139.074C656.014 138.446 666.098 136.002 670.709 130.588C674.633 126.004 674.09 115.25 671.863 108.394C666.128 90.5442 658.464 73.2546 651.336 55.8645C649.438 51.2035 647.707 45.55 644.052 42.7381C638.693 38.5737 631.664 36.5799 625.37 33.6137C622.42 41.5123 615.95 50.0096 617.189 57.2168C619.633 71.5107 626.336 85.0514 631.535 99.7702C622.087 102.646 615.973 103.423 614.735 91.6923C613.621 81.3931 607.238 74.7025 597.088 70.9173C544.539 51.2658 493.134 27.6457 439.289 12.6926C401.682 2.26331 360.777 2.15202 321.202 0.219565C300.669 -0.78372 279.115 1.67455 259.27 7.12104C222.329 17.2779 194.272 37.8061 194.579 82.0968C162.408 84.0395 131.422 85.8802 100.428 87.8522C71.7336 89.6818 43.3115 92.6878 18.764 109.992C17.9614 110.552 16.6633 110.555 15.9738 111.214C7.8154 119.388 -5.19633 127.872 2.18767 140.239C10.1857 153.605 22.9522 145.661 33.0792 139.501C61.5104 122.147 93.6812 122.789 125.13 120.092C145.914 118.314 166.887 118.208 187.59 115.806C198.463 114.53 203.593 118.325 207.137 127.671C225.808 176.993 265.109 203.597 312.587 219.998C334.011 227.397 356.271 223.371 377.282 216.621C398.464 209.868 404.526 186.919 395.877 166.921C371.938 111.515 321.152 99.5766 270.183 87.6008C255.993 84.2518 241.288 83.0223 226.577 80.8034C225.727 62.765 232.283 51.3583 248.061 44.632C281.984 30.1575 317.403 27.7321 353.433 30.6574C398.399 34.29 442.98 40.5246 485.044 57.7295C517.473 70.9683 549.373 85.4687 581.468 99.4001C581.239 100.323 581.01 101.246 580.781 102.169L580.883 102.228ZM235.497 118.78C276.906 116.731 360.907 141.612 367.106 189.795C329.892 211.053 251.354 167.132 235.497 118.78Z" fill="currentcolor" />
  </svg>
)

function Accounting() {
  const [isOn, setIsOn] = useState(false)
  const [plans, setPlans] = useState([])
  const [plansLoading, setPlansLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function fetchPlans() {
      try {
        const result = await loadPlans()
        if (active) setPlans(result)
      } finally {
        if (active) setPlansLoading(false)
      }
    }

    fetchPlans()
    return () => { active = false }
  }, [])

  return (
    <section id="accounting" className={styles.accounting}>
      <h1 className={styles.accountingHeader}>
        not sure if you're actually making money?
      </h1>
      <p className={styles.accountingSubHeader}>
        We bring your sales, purchases, payroll and assets into one place, with clear reports that show where your money goes.
      </p>

      <div className={styles.accountingContainer}>
        <div className={styles.billingPeriod}>
          <p className={styles.monthlyLabel} style={{ color: isOn ? 'var(--secondary-text)' : 'var(--brand-color)' }}>Monthly</p>
          <Toggle isOn={isOn} onChange={setIsOn} />
          <p className={styles.annuallyLabel}>
            <span style={{ color: isOn ? 'var(--brand-color)' : 'var(--secondary-text)' }}>Annually</span>
            <span className={styles.savingsBadge}>{savingsArrow}<span>save 13%</span></span>
          </p>
        </div>
        <div className={styles.planBody}>
          {plansLoading ? (
            <div className={styles.planSkeleton}>
              {Array.from({ length: 4 }, (_, index) => (
                <PlanSkeleton key={index} middle={index === 1} />
              ))}
            </div>
          ) : (
            <div className={styles.plansContainer}>
              {plans.map((plan, index) => (
                <Plan
                  key={plan.id}
                  name={plan.name}
                  price={isOn ? plan.yearly_price : plan.monthly_price}
                  isMostPopular={plan.isMostPopular}
                  buttonText="Subscribe Now"
                  description={index !== 0 ? `Everything in the ${plans[index - 1].name}, plus:` : undefined}
                  features={plan.features.filter((feature) => feature.enabled).map((feature) => feature.en)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Accounting
