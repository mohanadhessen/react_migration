import { RIGHT_ICON, LANGUAGE_ICON, THEME_ICON, NOTIFICATION_ICON } from '../../../assets/icons/SettingsIcons.jsx'
import styles from './Settings.module.css'
import { Accordion } from '@mantine/core'
import { useEffect, useState } from "react";
import darkThemePage from '../../../assets/darkThemePage.svg'
import lightThemePage from '../../../assets/lightThemePage.svg'

import Toggle from '../../../components/toggle/Toggle';
import Radio from '../../../components/radio/Radio';
function Settings() {
  const [selected, setSelected] = useState(
    () => localStorage.getItem("theme") || "system"
  );


  const [systemTheme, setSystemTheme] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const [lang, setLang] = useState("en");
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [notificationSettings, setNotificationSettings] = useState({
    allNotifications: false,
    emailAlerts: false,
    newUser: false,
    newSubscription: false,
    newReview: false,
    newRequest: false,
  })

  function updateNotificationSetting(name, value) {
    setNotificationSettings((currentSettings) => ({
      ...currentSettings,
      [name]: value,
    }))
  }

  useEffect(() => {
    localStorage.setItem("theme", selected);

    const theme = selected === "system"
      ? (systemTheme ? "dark" : "light")
      : selected;

    document.documentElement.dataset.theme = theme;
  }, [selected, systemTheme]);



  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleThemeChange = (event) => {
      setSystemTheme(event.matches);
    };

    mediaQuery.addEventListener("change", handleThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleThemeChange);
    };
  }, []);


  return (
    <section className={styles.settings}>

      <div className={styles.settingsContent}>
        <div className={styles.settingsGroup}>
          <p>General settings</p>
          <div className={styles.accordionWrapper}>
            <Accordion
              variant='default'
              chevron={RIGHT_ICON}
              value={activeAccordion}
              onChange={setActiveAccordion}
            >
              <Accordion.Item className={styles.accordionItem} value='language'>
                <Accordion.Control>
                  <div className={styles.accordionBody}>
                    {LANGUAGE_ICON}
                    <div className={styles.accordionText}>
                      <p className={styles.accordionTextMain}>
                        Language
                      </p>
                      <p className={styles.accordionTextSub}>
                        Manage Language
                      </p>
                    </div>
                  </div>
                </Accordion.Control>
                <Accordion.Panel>
                  <div className={styles.languageContainer}>
                    <label className={styles.englishContainer}>
                      <div className={styles.languageTextContainer}>
                        <p className={styles.languageTextMain}>English</p>

                      </div>
                      <Radio name='language' value='en' checked={lang === 'en'} onChange={(e) => setLang(e.target.value)} />
                    </label>

                    <label className={styles.englishContainer}>
                      <div className={styles.languageTextContainer}>
                        <p className={styles.languageTextMain}>العربية</p>

                      </div>
                      <Radio name='language' value='ar' checked={lang === 'ar'} onChange={(e) => setLang(e.target.value)} />
                    </label>

                  </div>
                </Accordion.Panel>
              </Accordion.Item>


              <Accordion.Item className={styles.accordionItem} value='theme'>
                <Accordion.Control>
                  <div className={styles.accordionBody}>
                    {THEME_ICON}
                    <div className={styles.accordionText}>
                      <p className={styles.accordionTextMain}>
                        Theme & Display
                      </p>
                      <p className={styles.accordionTextSub}>
                        Set light/dark mode
                      </p>
                    </div>
                  </div>
                </Accordion.Control>
                <Accordion.Panel>
                  <div className={styles.themeOptions}>
                    <button className={styles.themeOption} onClick={() => setSelected('dark')}>
                      <div className={`${styles.themeContainer} ${selected === 'dark' ? styles.selected : ''}`}><img src={darkThemePage} alt="" /></div>
                      <span className={selected === 'dark' ? styles.selectedText : ''}>Dark</span>
                    </button>
                    <button className={styles.themeOption} onClick={() => setSelected('light')}>
                      <div className={`${styles.themeContainer} ${selected === 'light' ? styles.selected : ''}`}><img src={lightThemePage} alt="" /></div>
                      <span className={selected === 'light' ? styles.selectedText : ''}>Light</span>
                    </button>
                    <button className={styles.themeOption} onClick={() => setSelected('system')}>
                      <div className={`${styles.themeContainer} ${selected === 'system' ? styles.selected : ''}`}><img src={systemTheme ? darkThemePage : lightThemePage} alt="System theme" /></div>
                      <span className={selected === 'system' ? styles.selectedText : ''}>System</span>
                    </button>
                  </div>
                </Accordion.Panel>
              </Accordion.Item>


              <Accordion.Item className={styles.accordionItem} value='notifications'>
                <Accordion.Control>
                  <div className={styles.accordionBody}>
                    {NOTIFICATION_ICON}
                    <div className={styles.accordionText}>
                      <p className={styles.accordionTextMain}>
                        Notifications

                      </p>
                      <p className={styles.accordionTextSub}>
                        Choose what you are notified about and how
                      </p>
                    </div>
                  </div>
                </Accordion.Control>
                <Accordion.Panel>


                  <div className={styles.toggleContainer}>
                    <Toggle mainText="All notifications" isOn={notificationSettings.allNotifications} onChange={(value) => updateNotificationSetting('allNotifications', value)} />
                    <Toggle mainText="Email alerts" isOn={notificationSettings.emailAlerts} onChange={(value) => updateNotificationSetting('emailAlerts', value)} />
                    <Toggle mainText="New user" isOn={notificationSettings.newUser} onChange={(value) => updateNotificationSetting('newUser', value)} />
                    <Toggle mainText="New subscription" isOn={notificationSettings.newSubscription} onChange={(value) => updateNotificationSetting('newSubscription', value)} />
                    <Toggle mainText="New review" isOn={notificationSettings.newReview} onChange={(value) => updateNotificationSetting('newReview', value)} />
                    <Toggle mainText="New request" isOn={notificationSettings.newRequest} onChange={(value) => updateNotificationSetting('newRequest', value)} />
                  </div>
                </Accordion.Panel>
              </Accordion.Item>


            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Settings


