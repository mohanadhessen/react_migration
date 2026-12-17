import { useEffect, useMemo, useRef, useState } from 'react'
import * as echarts from 'echarts'
import DashboardCard from '../../../../../components/dashboard-card/DashboardCard'
import styles from './UsersGrowth.module.css'

const TIMEFILTERS = ['1M', '6M', '1Y']

const USER_GROWTH_DATA = [
  { date: '2026-10-25', value: 22 },
  { date: '2026-10-26', value: 25 },
  { date: '2026-10-27', value: 23 },
  { date: '2026-10-28', value: 28 },
  { date: '2026-10-29', value: 26 },
  { date: '2026-10-30', value: 24 },
  { date: '2026-10-31', value: 27 },
  { date: '2026-11-01', value: 31 },
  { date: '2026-11-02', value: 29 },
  { date: '2026-11-03', value: 33 },
  { date: '2026-11-04', value: 36 },
  { date: '2026-11-05', value: 34 },
  { date: '2026-11-06', value: 31 },
  { date: '2026-11-07', value: 35 },
  { date: '2026-11-08', value: 39 },
  { date: '2026-11-09', value: 37 },
  { date: '2026-11-10', value: 43 },
  { date: '2026-11-11', value: 46 },
  { date: '2026-11-12', value: 44 },
  { date: '2026-11-13', value: 41 },
  { date: '2026-11-14', value: 45 },
  { date: '2026-11-15', value: 48 },
  { date: '2026-11-16', value: 46 },
  { date: '2026-11-17', value: 50 },
  { date: '2026-11-18', value: 53 },
  { date: '2026-11-19', value: 51 },
  { date: '2026-11-20', value: 49 },
  { date: '2026-11-21', value: 52 },
  { date: '2026-11-22', value: 55 },
  { date: '2026-11-23', value: 58 },
]

const hexToRgba = (hex, alpha) => {
  const value = parseInt(hex.replace('#', ''), 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

function generateTimestamps(filter) {
  const end = new Date()
  const start = new Date(end)

  switch (filter) {
    case '1M':
      start.setDate(start.getDate() - 30)
      break
    case '6M':
      start.setMonth(start.getMonth() - 6)
      break
    case '1Y':
      start.setFullYear(start.getFullYear() - 1)
      break
    default:
      return []
  }

  const diff = end.getTime() - start.getTime()

  return Array.from({ length: 6 }, (_, i) => {
    const date = new Date(start.getTime() + (diff / 5) * i)

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  })
}

function UsersGrowth() {
  const growthChartRef = useRef(null)
  const [growthTimeFilter, setGrowthTimeFilter] = useState('1M')

  const timestamps = useMemo(
    () => generateTimestamps(growthTimeFilter),
    [growthTimeFilter]
  )

  useEffect(() => {
    if (!growthChartRef.current) return

    const chart = echarts.init(growthChartRef.current)
    const rangeInDays = { '1M': 30, '6M': 183, '1Y': 365 }[growthTimeFilter]
    const lastDate = new Date(USER_GROWTH_DATA.at(-1).date)
    const rangeStart = new Date(lastDate)
    rangeStart.setDate(rangeStart.getDate() - rangeInDays)
    const chartData = USER_GROWTH_DATA.filter(({ date }) => new Date(date) >= rangeStart)

    const brandColor = getComputedStyle(document.documentElement).getPropertyValue('--brand-color').trim()

    chart.setOption({
      tooltip: {
        backgroundColor: 'var(--card-background)',
        textStyle: { color: 'var(--primary-text)' },
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          z: 1,
          lineStyle: {
            color: 'rgba(255,255,255,0.15)',
            width: 1
          }
        },
        formatter: (params) => {
          const { axisValue, value } = params[0]

          const label = new Date(axisValue).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })

          return `${label}<br/>
            <span style="color: ${brandColor}; font-weight: 600">Users:</span>
            <span style="font-weight: 600">${value.toLocaleString()}</span>`
        },
      },

      grid: {
        left: 8,
        right: 8,
        top: 24,
        bottom: 0,
      },

      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: chartData.map(d => d.date),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { show: false },
      },

      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisLabel: { show: false },
        splitLine: { show: false },
      },

      series: [{
        name: 'Users',
        type: 'line',
        itemStyle: { color: brandColor },
        smooth: false,
        showSymbol: false,
        data: chartData.map(d => d.value),
        lineStyle: { width: 3, color: brandColor },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: hexToRgba(brandColor, 0.25) },
              { offset: 1, color: hexToRgba(brandColor, 0) },
            ],
            global: false,
          },
        },
      }],
    })

    const resizeCharts = () => chart.resize()

    window.addEventListener('resize', resizeCharts)

    return () => {
      window.removeEventListener('resize', resizeCharts)
      chart.dispose()
    }
  }, [growthTimeFilter])

  return (
    <div className={styles.usersGrowthCard}>
      <DashboardCard
        title={<p className={styles.mainCardTitle}>Users Growth</p>}
        actions={(
          <div className={styles.timeRangeSelection}>
            {TIMEFILTERS.map((timeFilter) => (
              <button
                key={timeFilter}
                type="button"
                className={`${styles.timeRangeBill} ${growthTimeFilter === timeFilter ? styles.activeBill : ''}`}
                onClick={() => setGrowthTimeFilter(timeFilter)}
                aria-pressed={growthTimeFilter === timeFilter}
              >
                {growthTimeFilter === timeFilter && <span className={styles.activeBillBackground} />}
                <span className={styles.timeRangeContent}>{timeFilter}</span>
              </button>
            ))}
          </div>
        )}
      >
        <div
          ref={growthChartRef}
          className={styles.userGrowthChart}
          data-carousel-no-drag="true"
          role="img"
          aria-label="User growth line chart for November"
        />

        <ul className={styles.chartTimeStamps}>
          {timestamps.map((timeStamp, index) => <li key={index}>{timeStamp}</li>)}
        </ul>

        <ul className={styles.chartTimeStampsMobile}>
          {[timestamps[0], timestamps[timestamps.length - 1]].map((timeStamp, index) => (
            <li key={index}>
              {timeStamp}
            </li>
          ))}
        </ul>
      </DashboardCard>
    </div>
  )
}

export default UsersGrowth
