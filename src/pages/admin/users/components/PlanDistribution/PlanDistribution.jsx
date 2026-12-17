import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import DashboardCard from '../../../../../components/dashboard-card/DashboardCard'
import styles from './PlanDistribution.module.css'

const DATA = [
  { value: 1048, name: 'Starter', itemStyle: { color: '#815222' } },
  { value: 735, name: 'Business', itemStyle: { color: '#A5692C' } },
  { value: 580, name: 'Pro', itemStyle: { color: '#C98036' } },
  { value: 484, name: 'Enterprise', itemStyle: { color: '#D3965A' } },
  { value: 300, name: 'No Plan', itemStyle: { color: '#F0DBC7' } }
]

const total = DATA.reduce((sum, item) => sum + item.value, 0)

function PlanDistribution() {
  const chartRef = useRef(null)

  useEffect(() => {
    const chart = echarts.init(chartRef.current, null, { renderer: 'svg' })

    chart.setOption({
      tooltip: { trigger: 'item', backgroundColor: 'var(--card-background)', textStyle: { color: 'var(--primary-text)' } },
      graphic: [
        {
          type: 'group',
          left: 'center',
          top: 'center',
          children: [
            {
              type: 'text',
              style: {
                text: total.toLocaleString(),
                fontSize: 32,
                fontWeight: 600,
                fill: 'var(--primary-text)',
                textAlign: 'center',
                textVerticalAlign: 'bottom',
              },
            },
            {
              type: 'text',
              top: 8,
              style: {
                text: 'users',
                fontSize: 14,
                fill: 'var(--secondary-text)',
                textAlign: 'center',
                textVerticalAlign: 'top',
              },
            },
          ],
        },
      ],
      series: [
        {
          name: 'Access From',
          type: 'pie',
          radius: ['65%', '90%'],

          avoidLabelOverlap: false,
          label: { show: false },
          emphasis: { label: { show: false } },
          labelLine: { show: false },
          itemStyle: {
            borderColor: '#2B2B2B',
            borderWidth: 4,
            borderRadius: 4,
          },
          data: DATA
        }
      ]
    })

    const resizeChart = () => chart.resize()

    window.addEventListener('resize', resizeChart)

    return () => {
      window.removeEventListener('resize', resizeChart)
      chart.dispose()
    }
  }, [])

  return (
    <div className={styles.planDistributionCard}>
      <DashboardCard title={<p className={styles.mainCardTitle}>Plan distribution</p>}>
        <div className={styles.PlanDistribution}>
          <div ref={chartRef} className={styles.chart} />
          <div className={styles.legendsContainer}>
            {DATA.map((planData) => (
              <div className={styles.legend} key={planData.name}>
                <p className={styles.planName}>
                  <span className={styles.planColor} style={{ backgroundColor: planData.itemStyle.color }}></span> {planData.name}
                </p>
                <div className={styles.planStats}>
                  <p className={styles.planPercentage}> {((planData.value / total) * 100).toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default PlanDistribution
