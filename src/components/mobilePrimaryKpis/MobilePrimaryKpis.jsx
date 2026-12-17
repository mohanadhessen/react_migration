import styles from './MobilePrimaryKpis.module.css'
import { Carousel } from '@mantine/carousel';


function MobilePrimaryKpis({ children }) {
  return <Carousel
    slideSize="100%"
    slideGap="12px"
    withControls={false}
    emblaOptions={{
      watchDrag: (_embla, event) => !event.target.closest('[data-carousel-no-drag]'),
    }}
    classNames={{ indicators: styles.indicators, indicator: styles.indicator }}
  >
    {children}
  </Carousel>
}

export default MobilePrimaryKpis
