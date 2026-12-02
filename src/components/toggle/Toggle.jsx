import { motion } from "motion/react"
import { useState, startTransition } from "react";

const spring = {
  type: "spring",
  visualDuration: 0.2,
  bounce: 0.2,
}


import styles from './Toggle.module.css'



function ToggleHealper({ isOn, setIsOn }) {
  return (
    <div className={styles.toggleExample}>
      <button
        className={styles.toggleContainer}
        style={{
          justifyContent: isOn ? "flex-end" : "flex-start",
          backgroundColor: isOn
            ? "var(--brand-color, #4f46e5)"
            : "var(--border-color, #d4d4d8)",
        }}
        onClick={() => setIsOn((prev) => !prev)}
        role="switch"
        aria-checked={isOn}
      >
        <motion.div className={styles.toggleHandle} layout transition={spring} />
      </button>
    </div>
  )
}



function Toggle({ mainText = "", subText = "", isOn, setIsOn }) {
  return (
    <div className={styles.toggle}>
      <div className={styles.noticicationContainer}>
        <div className={styles.noticicationHeader}>
          {(mainText || subText) && (
            <div className={styles.noticicationHeaderText}>
              {mainText && <p className={styles.langaugeTextMain}>{mainText}</p>}
              {subText && <p className={styles.langaugeTextSub}>{subText}</p>}
            </div>
          )}
          <ToggleHealper isOn={isOn} setIsOn={setIsOn} />
        </div>
      </div>
    </div>
  );
}

export default Toggle;
