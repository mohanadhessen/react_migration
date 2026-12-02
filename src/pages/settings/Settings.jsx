import { RIGHT_ICON, LANGUAGE_ICON, THEME_ICON, NOTIFICATION_ICON } from '../../assets/icons/SettingsIcons.jsx'
import styles from './Settings.module.css'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import { useEffect, useState } from "react";
import darkThemePage from '../../assets/darkThemePage.svg'
import lightThemePage from '../../assets/lightThemePage.svg'

import Toggle from '../../components/toggle/Toggle';
import Radio from '../../components/radio/Radio';
function Settings() {

  const [selected, setSelected] = useState(
    () => localStorage.getItem("theme") || "system"
  );


  const [systemTheme, setSystemTheme] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const [lang, setLang] = useState("en");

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
          <div className={styles.AccordionWraper}>
            <div className={styles.accordingContainer}>

              <Accordion>
                <AccordionSummary expandIcon={RIGHT_ICON}>
                  <div className={styles.accordingBody}>
                    {LANGUAGE_ICON}
                    <div className={styles.accordingText}>
                      <p className={styles.accordingTextMain}>
                        Language
                      </p>
                      <p className={styles.accordingTextSub}>
                        Manage Language
                      </p>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails>
                  <div className={styles.lanaugeContainer}>
                    <label className={styles.englishContainer}>
                      <div className={styles.langaugeTextConatiner}>
                        <p className={styles.langaugeTextMain}>English</p>
                        <p className={styles.langaugeTextSub}>English</p>
                      </div>
                      <Radio name='language' value='en' checked={lang === 'en'} onChange={(e) => setLang(e.target.value)} />
                    </label>

                    <label className={styles.englishContainer}>
                      <div className={styles.langaugeTextConatiner}>
                        <p className={styles.langaugeTextMain}>العربية</p>
                        <p className={styles.langaugeTextSub}>Arabic</p>
                      </div>
                      <Radio name='language' value='ar' checked={lang === 'ar'} onChange={(e) => setLang(e.target.value)} />
                    </label>

                  </div>
                </AccordionDetails>
              </Accordion>


            </div>
            <div className={styles.accordingContainer}>

              <Accordion>
                <AccordionSummary expandIcon={RIGHT_ICON}>
                  <div className={styles.accordingBody}>
                    {THEME_ICON}
                    <div className={styles.accordingText}>
                      <p className={styles.accordingTextMain}>
                        Theme & Display
                      </p>
                      <p className={styles.accordingTextSub}>
                        Set light/dark mode
                      </p>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails>
                  <div className={styles.themeConatiner}>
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
                </AccordionDetails>
              </Accordion>


            </div>
            <div className={styles.accordingContainer}>

              <Accordion>
                <AccordionSummary expandIcon={RIGHT_ICON}>
                  <div className={styles.accordingBody}>
                    {NOTIFICATION_ICON}
                    <div className={styles.accordingText}>
                      <p className={styles.accordingTextMain}>
                        Notifications

                      </p>
                      <p className={styles.accordingTextSub}>
                        Choose what you are notified about and how
                      </p>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails>


                  <div className={styles.toggleContainer}>
                    <Toggle mainText="All notifications" subText="Turn every notification on or off" />
                    <Toggle mainText="email alerts" subText="Send emails along with notifications" />
                    <Toggle mainText="New user" subText="Get notified when a new user registers" />
                    <Toggle mainText="New subscription" subText="Get notified when a user subscribes to a plan" />
                    <Toggle mainText="New review" subText="Get notified when a user submits a review" />
                    <Toggle mainText="New request" subText="Get notified when a new request is submitted" />
                  </div>
                </AccordionDetails>
              </Accordion>


            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Settings


