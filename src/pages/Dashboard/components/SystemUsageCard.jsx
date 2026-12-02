import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import DashboardCard from '../../../components/dashboard-card/DashboardCard'
import styles from './SystemUsageCard/SystemUsageCard.module.css'

function SystemUsageCard() {
  const halfPieChartRef = useRef(null)

  useEffect(() => {
    const el = halfPieChartRef.current
    if (!el) return

    const chart = echarts.init(el)
    const brandColor = getComputedStyle(document.documentElement).getPropertyValue('--brand-color').trim()
    const backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--background-color').trim()
    const primaryTextColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-text').trim()

    const getLayout = () => {
      const width = el.clientWidth
      const height = el.clientHeight
      const radius = Math.min(height, width / 2)
      return { center: [width / 2, height], radius }
    }

    const render = () => {
      const { center, radius } = getLayout()

      chart.setOption({
        series: [{
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 10,
          center,
          radius,
          pointer: { show: false },
          progress: { show: true, roundCap: true, width: 18 },
          itemStyle: { color: brandColor },
          axisLine: {
            roundCap: true,
            lineStyle: { width: 18, color: [[1, backgroundColor]] },
          },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: {
            show: true,
            offsetCenter: [0, -8],
            color: '#999',
            fontSize: 13,
          },
          detail: {
            show: true,
            offsetCenter: [0, -40],
            valueAnimation: false,
            color: primaryTextColor,
            fontSize: 28,
            fontWeight: 600,
            formatter: (value) => `${((value / 10) * 100).toFixed(0)}%`,
          },
          data: [{ value: 2.5, name: '2.5 of 10 GB used' }],
        }],
      })
    }

    render()

    const handleResize = () => {
      if (el.clientWidth === 0 || el.clientHeight === 0) return
      chart.resize()
      render()
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(el)
    window.addEventListener('resize', handleResize)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', handleResize)
      chart.dispose()
    }
  }, [])

  return (
    <div className={styles.systemUsageCard}>
      <DashboardCard title={<p className={styles.systemUsageTitle}>System Usage</p>}>
        <div ref={halfPieChartRef} className={styles.halfPieChart} />
        <div className={styles.emailKpis}>
          <div className={styles.emailKpi}>
            <div className={styles.emailLabels}>
              <p>Daily limit</p>
              <p>25/100</p>
            </div>
            <div className={styles.progressbarBase}>
              <div className={styles.progressbar} />
            </div>
          </div>
          <div className={styles.emailKpi}>
            <div className={styles.emailLabels}>
              <p>Monthly limit</p>
              <p>1800/3000</p>
            </div>
            <div className={styles.progressbarBase}>
              <div className={styles.progressbar} style={{ width: '75%' }} />
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default SystemUsageCard
