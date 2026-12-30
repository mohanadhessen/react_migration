import styles from './Plans.module.css'
import { PLUS_ICON } from '../../../assets/icons/UsersIcons'
import Toggle from '../../../components/toggle/Toggle';
import { RollingNumber } from '@mantine/core';
import { useEffect, useState } from 'react';
import { plans as loadPlans } from '../../../hooks/plans';
import PlanSkeleton from './components/PlanSkeleton/PlanSkeleton';
import { DragDropProvider } from '@dnd-kit/react';
import { RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers";
import { useSortable } from '@dnd-kit/react/sortable';
import { move } from '@dnd-kit/helpers';




const savingsArrow = <svg className={styles.savingsArrow} height="1.2em" viewBox="0 0 674 224" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M580.883 102.228C573.415 101.989 565.979 101.87 558.518 101.5C544.837 100.858 534.2 109.48 533.683 121.768C533.218 133.61 541.061 140.254 556.582 139.843C576.442 139.304 596.302 137.472 616.165 137.104C626.811 136.922 637.538 139.95 648.042 139.074C656.014 138.446 666.098 136.002 670.709 130.588C674.633 126.004 674.09 115.25 671.863 108.394C666.128 90.5442 658.464 73.2546 651.336 55.8645C649.438 51.2035 647.707 45.55 644.052 42.7381C638.693 38.5737 631.664 36.5799 625.37 33.6137C622.42 41.5123 615.95 50.0096 617.189 57.2168C619.633 71.5107 626.336 85.0514 631.535 99.7702C622.087 102.646 615.973 103.423 614.735 91.6923C613.621 81.3931 607.238 74.7025 597.088 70.9173C544.539 51.2658 493.134 27.6457 439.289 12.6926C401.682 2.26331 360.777 2.15202 321.202 0.219565C300.669 -0.78372 279.115 1.67455 259.27 7.12104C222.329 17.2779 194.272 37.8061 194.579 82.0968C162.408 84.0395 131.422 85.8802 100.428 87.8522C71.7336 89.6818 43.3115 92.6878 18.764 109.992C17.9614 110.552 16.6633 110.555 15.9738 111.214C7.8154 119.388 -5.19633 127.872 2.18767 140.239C10.1857 153.605 22.9522 145.661 33.0792 139.501C61.5104 122.147 93.6812 122.789 125.13 120.092C145.914 118.314 166.887 118.208 187.59 115.806C198.463 114.53 203.593 118.325 207.137 127.671C225.808 176.993 265.109 203.597 312.587 219.998C334.011 227.397 356.271 223.371 377.282 216.621C398.464 209.868 404.526 186.919 395.877 166.921C371.938 111.515 321.152 99.5766 270.183 87.6008C255.993 84.2518 241.288 83.0223 226.577 80.8034C225.727 62.765 232.283 51.3583 248.061 44.632C281.984 30.1575 317.403 27.7321 353.433 30.6574C398.399 34.29 442.98 40.5246 485.044 57.7295C517.473 70.9683 549.373 85.4687 581.468 99.4001C581.239 100.323 581.01 101.246 580.781 102.169L580.883 102.228ZM235.497 118.78C276.906 116.731 360.907 141.612 367.106 189.795C329.892 211.053 251.354 167.132 235.497 118.78Z" fill="currentcolor" />
</svg>


const CHECK_BADGE_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none">
    <path fill="var(--accent-color)" d="M9.76 3.2c.7-.76 1.03-1.15 1.42-1.32a2 2 0 0 1 1.64 0c.39.17.73.56 1.42 1.33c.31.35.47.52.65.65a2 2 0 0 0 .82.34c.22.04.46.03.93 0a5 5 0 0 1 1.94.07a2 2 0 0 1 1.15 1.15c.15.4.13.91.07 1.94c-.03.47-.04.7 0 .93a2 2 0 0 0 .34.82c.13.18.3.34.65.65c.77.7 1.16 1.03 1.33 1.42a2 2 0 0 1 0 1.64c-.18.39-.56.73-1.33 1.42c-.35.31-.52.47-.65.65a2 2 0 0 0-.34.82c-.04.22-.03.46 0 .93a5 5 0 0 1-.07 1.94a2 2 0 0 1-1.15 1.15c-.4.15-.91.13-1.94.07c-.47-.03-.7-.04-.93 0a2 2 0 0 0-.82.34c-.18.13-.34.3-.65.65c-.7.77-1.03 1.16-1.42 1.33a2 2 0 0 1-1.64 0c-.39-.18-.73-.56-1.42-1.33a4 4 0 0 0-.65-.65a2 2 0 0 0-.82-.34a4 4 0 0 0-.93 0a5 5 0 0 1-1.94-.07a2 2 0 0 1-1.15-1.15c-.15-.4-.13-.91-.07-1.94c.03-.47.04-.7 0-.93a2 2 0 0 0-.34-.82c-.13-.18-.3-.34-.65-.65c-.77-.7-1.16-1.03-1.33-1.42a2 2 0 0 1 0-1.64c.17-.39.56-.73 1.33-1.42c.35-.31.52-.47.65-.65a2 2 0 0 0 .34-.82c.04-.22.03-.46 0-.93a5 5 0 0 1 .07-1.94a2 2 0 0 1 1.15-1.15c.4-.15.91-.13 1.94-.07c.47.03.7.04.93 0a2 2 0 0 0 .82-.34c.18-.13.34-.3.65-.65" opacity="" />
    <path stroke="var(--accent-color)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.73 3.14c.75-.8 1.13-1.2 1.56-1.37a2 2 0 0 1 1.42 0c.43.16.81.57 1.56 1.37c.34.37.51.55.71.68a2 2 0 0 0 .7.29c.23.04.48.03.97.02c1.1-.04 1.66-.06 2.08.13a2 2 0 0 1 1 1c.2.43.18.98.14 2.09c-.02.5-.02.74.02.97a2 2 0 0 0 .3.7c.12.2.3.37.67.7c.8.76 1.2 1.14 1.37 1.57a2 2 0 0 1 0 1.42c-.16.43-.57.81-1.37 1.56c-.37.34-.55.51-.68.71a2 2 0 0 0-.29.7c-.04.23-.04.48-.02.97c.04 1.1.06 1.66-.13 2.08a2 2 0 0 1-1 1c-.43.2-.98.18-2.09.14a5 5 0 0 0-.97.02a2 2 0 0 0-.7.3c-.2.12-.37.3-.7.67c-.76.8-1.14 1.2-1.57 1.37a2 2 0 0 1-1.42 0c-.43-.16-.81-.57-1.56-1.37a4 4 0 0 0-.71-.68a2 2 0 0 0-.7-.29a5 5 0 0 0-.97-.02c-1.1.04-1.66.06-2.08-.13a2 2 0 0 1-1-1c-.2-.43-.18-.98-.14-2.09c.02-.5.02-.74-.02-.97a2 2 0 0 0-.3-.7a4 4 0 0 0-.67-.7c-.8-.76-1.2-1.14-1.37-1.57a2 2 0 0 1 0-1.42c.16-.43.57-.81 1.37-1.56c.37-.34.55-.51.68-.71a2 2 0 0 0 .29-.7c.04-.23.04-.48.02-.97c-.04-1.1-.06-1.66.13-2.08a2 2 0 0 1 1-1c.43-.2.98-.18 2.09-.14c.5.01.74.02.97-.02a2 2 0 0 0 .7-.3c.2-.12.37-.3.7-.67" />
    <path stroke="var(--brand-text-color)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m8.06 12.85l.98 1.2c.72.88 1.08 1.32 1.56 1.32c.47 0 .83-.44 1.54-1.32l3.8-4.69" />
  </g>
</svg>


const DRAG_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <path fill="currentColor" fillRule="evenodd" d="M16 2a2 2 0 1 1 0 4a2 2 0 0 1 0-4m0 8a2 2 0 1 1 0 4a2 2 0 0 1 0-4m-8 8a2 2 0 1 1 0 4a2 2 0 0 1 0-4m8 0a2 2 0 1 1 0 4a2 2 0 0 1 0-4M8 2a2 2 0 1 1 0 4a2 2 0 0 1 0-4m0 8a2 2 0 1 1 0 4a2 2 0 0 1 0-4" clipRule="evenodd" />
</svg>

const CANCEL_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <path fill="currentColor" d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12z" />
</svg>








function Sortable({ id, index }) {
  const [element, setElement] = useState(null);

  const { isDragging } = useSortable({
    id,
    index,
    element,
  });

  return (
    <li
      ref={setElement}
      className={styles.dragItem}
      data-shadow={isDragging || undefined}
    >
      <span className={styles.handle} style={{ color: "gray" }}>{DRAG_ICON}</span>
      {id}
      <button className={styles.cancelBtn}>{CANCEL_ICON}</button>
    </li>
  );
}






function Plan({ monthlyPrice, yearlyPrice, isAnnually, planName, features, isMostPopular, index, previousName }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedFeatures, setFeatures] = useState(features)
  const [draftPlanName, setDraftPlanName] = useState(planName)
  const [draftPrices, setDraftPrices] = useState({
    monthly: monthlyPrice,
    yearly: yearlyPrice,
  })
  const currentPrice = isAnnually ? draftPrices.yearly : draftPrices.monthly

  return (
    // UNCHANGED: the `editing` class on this div drives every animation in the CSS
    <div className={`${styles.plan} ${isEditing ? styles.editing : ''}`} >
      <div className={styles.namePriceContainer}>
        <div className={styles.planHeaderRow}>
          <div className={styles.planNameStack}>
            <p className={styles.planName}>
              {draftPlanName}
            </p>
            <div className={styles.editPlanName}>
              <input
                type="text"
                size={Math.max(draftPlanName.length, 1) + 3}
                value={draftPlanName}
                onChange={(e) => setDraftPlanName(e.target.value)}
              />
            </div>
          </div>
          {isMostPopular && <span className={styles.mostPopular}>Most popular</span>}
        </div>
        <div className={styles.planPriceStack}>
          <div className={styles.planPriceContainer}>
            <RollingNumber value={Number(currentPrice) || 0} prefix="KWD " fixedDecimalScale thousandSeparator fz="32px" fw={700} />
          </div>
          <div className={styles.editPlanPrice}>
            <span>KWD</span>
            <input
              type="text"
              inputMode="decimal"
              size={Math.max(String(currentPrice ?? '').length, 1) + 3}
              value={currentPrice}
              onChange={(e) => {
                const nextPrice = e.target.value
                if (!/^\d*\.?\d*$/.test(nextPrice)) return
                setDraftPrices((prev) => ({
                  ...prev,
                  [isAnnually ? 'yearly' : 'monthly']: nextPrice,
                }))
              }}
            />
          </div>
        </div>
      </div>
      {/* UNCHANGED markup: the button crossfade comes from the CSS changes */}
      <div className={styles.planActionBtns}>
        <button onClick={() => setIsEditing(true)} className={`${styles.planBtn} ${styles.editBtn}`} style={{ backgroundColor: isMostPopular ? "var(--brand-color)" : null }} >Edit plan</button>
        <button onClick={() => setIsEditing(false)} className={`${styles.planBtn} ${styles.saveBtn}`} style={{ backgroundColor: isMostPopular ? "var(--brand-color)" : null }} >Save plan</button>
      </div>


      <div className={styles.featuresContainer}>
        {index !== 0 && (
          <p className={styles.planDescription}>
            {`Everything in the ${previousName}, plus:`}
          </p>
        )}


        <div className={styles.listStack}>


          <div className={styles.viewList}>
            {editedFeatures.map((feature) =>
              feature.enabled && (
                <div key={feature.en} className={styles.feature}>
                  <span className={styles.checkCircle}>{CHECK_BADGE_ICON}</span> {feature.en}
                </div>
              )
            )}
          </div>

          <div className={styles.editList}>
            <DragDropProvider
              modifiers={[RestrictToVerticalAxis]}
              onDragEnd={(event) => {
                setFeatures((items) => move(items, event));
              }}
            >
              <ul className={styles.dragItemContainer}>

                {editedFeatures.map((feature, i) => (
                  <Sortable key={feature.en} id={feature.en} index={i} />
                ))}
              </ul>
            </DragDropProvider>
          </div>
        </div>


        <div className={styles.addWrap}>
          <div className={styles.addWrapInner}>
            <div className={styles.addingFeature}>
              <div className={styles.addFeatureContainer}>
                {DRAG_ICON}
                <input type="text" placeholder='Add a feature' className={styles.addingFeatureInput} />
              </div>
              <button className={styles.addingFeatureBtn}>{PLUS_ICON}</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )

}



function Plans() {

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


  return <section className={styles.plans}>
    <div className={styles.billingPeriod}>
      <p className={styles.monthlyLabel} style={{ color: isOn ? "var(--secondary-text)" : "var(--brand-color)" }}>Monthly</p>
      <Toggle isOn={isOn} onChange={setIsOn} />
      <p className={styles.annuallyLabel} ><span style={{ color: isOn ? "var(--brand-color)" : "var(--secondary-text)" }}>Annually</span> <span className={styles.savingsBadge}> {savingsArrow}<span >save 13%</span></span></p>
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
              monthlyPrice={plan.monthly_price}
              yearlyPrice={plan.yearly_price}
              isAnnually={isOn}
              planName={plan.name}
              features={plan.features}
              isMostPopular={plan.isMostPopular}
              index={index}
              previousName={index > 0 ? plans[index - 1].name : null}
            />
          ))}
        </div>
      )}
    </div>
  </section>
}

export default Plans
