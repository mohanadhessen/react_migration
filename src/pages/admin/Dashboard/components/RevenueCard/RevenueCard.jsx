import styles from './RevenueCard.module.css'
import DashboardCard from '../../../../../components/dashboard-card/DashboardCard'
import * as echarts from 'echarts'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const REVENUE_DATA = [
  { date: '2026-10-17', value: 3612 },
  { date: '2026-10-18', value: 4085 },
  { date: '2026-10-19', value: 3794 },
  { date: '2026-10-20', value: 4468 },
  { date: '2026-10-21', value: 4936 },
  { date: '2026-10-22', value: 2851 },
  { date: '2026-10-23', value: 2284 },
  { date: '2026-10-24', value: 3897 },
  { date: '2026-10-25', value: 4563 },
  { date: '2026-10-26', value: 5324 },
  { date: '2026-10-27', value: 3608 },
  { date: '2026-10-28', value: 2947 },
  { date: '2026-10-29', value: 3992 },
  { date: '2026-10-30', value: 4941 },
  { date: '2026-10-31', value: 5703 },
  { date: '2026-11-01', value: 4462 },
  { date: '2026-11-02', value: 5128 },
  { date: '2026-11-03', value: 4279 },
  { date: '2026-11-04', value: 5512 },
  { date: '2026-11-05', value: 7508 },
  { date: '2026-11-06', value: 5317 },
  { date: '2026-11-07', value: 4086 },
  { date: '2026-11-08', value: 4938 },
  { date: '2026-11-09', value: 4561 },
  { date: '2026-11-10', value: 5698 },
  { date: '2026-11-11', value: 7032 },
  { date: '2026-11-12', value: 4089 },
  { date: '2026-11-13', value: 5326 },
  { date: '2026-11-14', value: 4944 },
  { date: '2026-11-15', value: 4467 },
]

const TIMEFILTERS = ['1M', '6M', '1Y']
const DATE_RANGE_END = new Date()

function generateTimestamps(filter, endDate) {
  const end = new Date(endDate)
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

  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(start.getTime() + (diff / 5) * index)

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  })
}

const TIMESTAMPS_BY_FILTER = Object.fromEntries(
  TIMEFILTERS.map((filter) => [filter, generateTimestamps(filter, DATE_RANGE_END)])
)

function hexToRgba(hex, alpha) {
  const value = parseInt(hex.replace('#', ''), 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

function RevenueCard() {
  const chartRef = useRef(null)

  const [currentTimeFilter, setCurrentTimeFilter] = useState('1M')
  const timestamps = TIMESTAMPS_BY_FILTER[currentTimeFilter]

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const brandColor = getComputedStyle(document.documentElement).getPropertyValue('--brand-color').trim();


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
          const { axisValue, value } = params[0];

          const label = new Date(axisValue).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return `${label}<br/>
          <span style="color: ${brandColor}; font-weight: 600">Revenue:</span>
          <span style="font-weight: 600">${value.toLocaleString()}</span>`;
        },
      },

      grid: { left: 8, right: 8, top: 24, bottom: 0, },

      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: REVENUE_DATA.map(d => d.date),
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
        name: 'Revenue',
        type: 'line',
        itemStyle: { color: brandColor },
        smooth: false,
        showSymbol: false,
        data: REVENUE_DATA.map(d => d.value),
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
    });

    const resizeCharts = () => chart.resize();

    window.addEventListener('resize', resizeCharts);

    return () => {
      window.removeEventListener('resize', resizeCharts);
      chart.dispose();
    };
  }, []);


  return <div className={styles.revenueCard}>
    <DashboardCard title={<p className={styles.revenueTitle}>Revenue</p>} actions={<div className={styles.timeRangeSelection}>
      {TIMEFILTERS.map((timeFilter) => (
        <button
          key={timeFilter}
          className={`${styles.timeRangeBill} ${currentTimeFilter === timeFilter ? styles.activeBill : ''}`} onClick={() => setCurrentTimeFilter(timeFilter)}>
          {currentTimeFilter === timeFilter && (
            <motion.span layoutId="revenue-active-filter" className={styles.activeBillBackground} transition={{ type: 'spring', stiffness: 700, damping: 40 }} />)}
          <span className={styles.timeRangeContent}>{timeFilter}</span>
        </button>
      ))}
    </div>}>
      <div
        ref={chartRef}
        className={styles.chart}
        data-carousel-no-drag="true"
        role="img"
        aria-label="Revenue line chart for November"
      />

      <ul className={styles.chartTimeStamps}>
        {timestamps.map((timeStamp) => <li key={timeStamp}>{timeStamp}</li>)}
      </ul>

      <ul className={styles.chartTimeStampsMobile}>
        {[timestamps[0], timestamps[timestamps.length - 1]].map((timeStamp) => (
          <li key={timeStamp}>
            {timeStamp}
          </li>
        ))}
      </ul>


    </DashboardCard>
  </div>
}

export default RevenueCard
