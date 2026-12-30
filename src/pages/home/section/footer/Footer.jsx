import styles from './Footer.module.css'
import Logo from '../../../../components/logo/Logo'
import PrimaryBtn from '../../../../components/primary-btn/PrimaryBtn'
import { Textarea, PhoneInput, TextInput } from '@mantine/core'


const LINKDIN_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <path fill="currentColor" fillRule="evenodd" d="M1 2.838A1.84 1.84 0 0 1 2.838 1H21.16A1.837 1.837 0 0 1 23 2.838V21.16A1.84 1.84 0 0 1 21.161 23H2.838A1.84 1.84 0 0 1 1 21.161zm8.708 6.55h2.979v1.496c.43-.86 1.53-1.634 3.183-1.634c3.169 0 3.92 1.713 3.92 4.856v5.822h-3.207v-5.106c0-1.79-.43-2.8-1.522-2.8c-1.515 0-2.145 1.089-2.145 2.8v5.106H9.708zm-5.5 10.403h3.208V9.25H4.208zM7.875 5.812a2.063 2.063 0 1 1-4.125 0a2.063 2.063 0 0 1 4.125 0" clipRule="evenodd" />
</svg>


function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.leftSection}>
        <div className={styles.infoColumns}>
          <div className={styles.infoColumn}>
            <h2 className={styles.columnHeading}>Street address</h2>
            <p className={styles.addressText}>
              Mubarak Al-Kabeer Street,<br />
              Sharq,<br />
              Capital Governorate,<br />
              Kuwait
            </p>
          </div>

          <div className={styles.infoColumn}>
            <h2 className={styles.columnHeading}>Contact Us</h2>
            <div className={styles.columnLinks}>
              <a href="tel:+96550897501">+965 5089 7501</a>
              <a href="mailto:info@badiaprojectmanagement.com">info@badiaprojectmanagement.com</a>
              <a href="https://www.linkedin.com/company/badia-for-project-management/" target="_blank" rel="noreferrer" className={styles.linkdin}>
                {LINKDIN_ICON} LinkedIn
              </a>
            </div>
          </div>

          <div className={styles.infoColumn}>
            <h2 className={styles.columnHeading}>Services</h2>
            <div className={styles.columnLinks}>
              <a href="#services">Feasibility Study</a>
              <a href="#accounting">Accounting Plans</a>
              <a href="#partnership">Partnership</a>
              <a href="#website-creation">Website Creation</a>
            </div>
          </div>
        </div>

        <div className={styles.logoContainer}>
          <Logo />
          <p className={styles.tagline}>
            We help you test your ideas before you invest, and improve the business you already run.
          </p>
        </div>
      </div>

      <div className={styles.rightSection}>
        <TextInput
          label="Email"
          placeholder="example@example.com"
          styles={{
            label: {
              marginBottom: '4px',
              fontWeight: 600,
            },
          }}
        />
        <div className={styles.formFields}>
          <PhoneInput
            label="Phone number"
            placeholder="Your phone number"
            defaultCountry="kw"
            preferredCountries={['kw', 'sa', 'ae', 'qa', 'bh', 'om']}
            excludeCountries={['il', 'ir']}
            withCountryAutoDetect
            comboboxProps={{ withinPortal: true, floatingStrategy: 'fixed' }}
            styles={{
              label: {
                marginBottom: '4px',
                fontWeight: 600,
              },
            }}
            renderFlag={(country) => (
              <img
                src={`https://hatscripts.github.io/circle-flags/flags/${country?.iso2 ?? 'xx'}.svg`}
                alt={country?.name ?? 'Select country'}
                style={{ width: 20, height: 20, borderRadius: 20 }}
              />
            )}
          />

          <TextInput
            label="Full Name"
            placeholder="Name"
            styles={{
              label: {
                marginBottom: '4px',
                fontWeight: 600,
              },
            }}
          />
        </div>
        <Textarea
          minRows={5}
          autosize
          label="Your message"
          placeholder="Hi, I’d like to learn more about your services. Could someone get in touch with me"
          classNames={{ input: styles.formInput }}
          styles={{
            label: {
              marginBottom: '8px',
              fontWeight: 600,
            },
          }}
        />
        <PrimaryBtn className={styles.sendMessageBtn}>
          Send a message
        </PrimaryBtn>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} Badia. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
