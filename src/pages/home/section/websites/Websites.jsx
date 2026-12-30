import styles from './Websites.module.css'
import Plan from '../../../../components/plan/Plan'

const WEBSITE_PLANS = [
  {
    id: 'introductory-website',
    name: 'Introductory Website',
    price: 150,
    isMostPopular: false,
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Contact form integration',
      'Basic SEO setup',
      'Social media links',
    ],
  },
  {
    id: 'custom-website',
    name: 'Custom Website',
    price: 250,
    isMostPopular: true,
    features: [
      'Unlimited pages',
      'Custom design & branding',
      'Advanced functionality',
      'Performance optimization',
      'Full SEO configuration',
      'Post-launch support (30 days)',
    ],
  },
]

function Websites() {
  return (
    <section id="websites" className={styles.websites}>
      <h1 className={styles.websiteSectionHeader}>
        Customers can't find you online?
      </h1>
      <p className={styles.subText}>
        We build you a website that puts your business where customers are searching, and helps you reach people beyond your shop’s walls.
      </p>

      <div className={styles.plansContainer}>
        {WEBSITE_PLANS.map((plan) => (
          <Plan
            key={plan.id}
            name={plan.name}
            price={plan.price}
            isMostPopular={plan.isMostPopular}
            buttonText="Get Started"
            features={plan.features}
          />
        ))}
      </div>
    </section>
  )
}

export default Websites
