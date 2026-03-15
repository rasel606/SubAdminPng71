import React, { useEffect, useMemo, useRef } from 'react'

import { CChartLine } from '@coreui/react-chartjs'
import { getStyle } from '@coreui/utils'

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short' })

const toNumber = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const buildMonthLabels = () => {
  const now = new Date()
  return Array.from({ length: 12 }, (_, index) => {
    const current = new Date(now.getFullYear(), now.getMonth() - (11 - index), 1)
    return monthFormatter.format(current)
  })
}

const MainChart = ({ stats = {} }) => {
  const chartRef = useRef(null)

  const chartData = useMemo(() => {
    const labels = buildMonthLabels()
    const monthlyDeposits = Array.isArray(stats?.monthlyData)
      ? stats.monthlyData.map((value) => toNumber(value))
      : Array(12).fill(0)

    const averageDeposit = monthlyDeposits.length
      ? monthlyDeposits.reduce((sum, value) => sum + value, 0) / monthlyDeposits.length
      : 0

    const currentMonth = toNumber(stats?.thisMonthDeposits)
    const currentWithdraw = toNumber(stats?.thisMonthWithdraws)
    const netFlow = currentMonth - currentWithdraw

    return {
      labels,
      datasets: [
        {
          label: 'Deposits (12 months)',
          backgroundColor: `rgba(${getStyle('--cui-info-rgb')}, .18)`,
          borderColor: getStyle('--cui-info'),
          pointHoverBackgroundColor: getStyle('--cui-info'),
          borderWidth: 2,
          fill: true,
          tension: 0.35,
          data: monthlyDeposits,
        },
        {
          label: 'Average deposit',
          backgroundColor: 'transparent',
          borderColor: getStyle('--cui-success'),
          pointHoverBackgroundColor: getStyle('--cui-success'),
          borderWidth: 2,
          borderDash: [6, 6],
          tension: 0.2,
          data: Array(12).fill(Math.round(averageDeposit)),
        },
        {
          label: 'Current net flow',
          backgroundColor: 'transparent',
          borderColor: getStyle('--cui-danger'),
          pointHoverBackgroundColor: getStyle('--cui-danger'),
          borderWidth: 1.5,
          tension: 0.2,
          data: Array.from({ length: 12 }, (_, index) =>
            index === 11 ? Math.round(netFlow) : null,
          ),
        },
      ],
    }
  }, [stats])

  const yAxisMax = useMemo(() => {
    const values = chartData.datasets.flatMap((dataset) => dataset.data.filter((value) => value !== null))
    const maxValue = Math.max(...values, 0)
    if (!maxValue) {
      return 100
    }

    return Math.ceil(maxValue * 1.2)
  }, [chartData])

  useEffect(() => {
    const handleColorSchemeChange = () => {
      if (chartRef.current) {
        setTimeout(() => {
          chartRef.current.options.scales.x.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          )
          chartRef.current.options.scales.x.grid.color = getStyle('--cui-border-color-translucent')
          chartRef.current.options.scales.x.ticks.color = getStyle('--cui-body-color')
          chartRef.current.options.scales.y.grid.borderColor = getStyle(
            '--cui-border-color-translucent',
          )
          chartRef.current.options.scales.y.grid.color = getStyle('--cui-border-color-translucent')
          chartRef.current.options.scales.y.ticks.color = getStyle('--cui-body-color')
          chartRef.current.update()
        })
      }
    }

    document.documentElement.addEventListener('ColorSchemeChange', handleColorSchemeChange)

    return () => {
      document.documentElement.removeEventListener('ColorSchemeChange', handleColorSchemeChange)
    }
  }, [chartRef])

  return (
    <>
      <CChartLine
        ref={chartRef}
        style={{ height: '300px', marginTop: '40px' }}
        data={chartData}
        options={{
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              labels: {
                color: getStyle('--cui-body-color'),
              },
            },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: ${toNumber(context.raw).toLocaleString()}`,
              },
            },
          },
          scales: {
            x: {
              grid: {
                color: getStyle('--cui-border-color-translucent'),
                drawOnChartArea: false,
              },
              ticks: {
                color: getStyle('--cui-body-color'),
              },
            },
            y: {
              beginAtZero: true,
              border: {
                color: getStyle('--cui-border-color-translucent'),
              },
              grid: {
                color: getStyle('--cui-border-color-translucent'),
              },
              max: yAxisMax,
              ticks: {
                color: getStyle('--cui-body-color'),
                maxTicksLimit: 5,
                stepSize: Math.max(1, Math.ceil(yAxisMax / 5)),
                callback: (value) => Number(value).toLocaleString(),
              },
            },
          },
          elements: {
            line: {
              tension: 0.4,
            },
            point: {
              radius: 0,
              hitRadius: 10,
              hoverRadius: 4,
              hoverBorderWidth: 3,
            },
          },
        }}
      />
    </>
  )
}

export default MainChart
