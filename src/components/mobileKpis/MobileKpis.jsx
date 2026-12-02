import styles from './MobileKpis.module.css'
import { Carousel } from '@mantine/carousel';





function MobileKpis({children}) {
  return <Carousel   slideSize="70%" slideGap="12px"  withControls={false} >
    {children}
  </Carousel>
}

export default MobileKpis
