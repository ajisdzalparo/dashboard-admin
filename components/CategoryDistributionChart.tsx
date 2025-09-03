'use client'

import React, { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts'
import { motion } from 'motion/react'

const COLOR = [
  '#8884d8',
  '#82ca9d',
  '#ffc658',
  '#ff8042',
  '#8dd1e1',
  '#a4de6c',
  '#d0ed57'
]

const dataCategory = [
  { name: 'Beverages', value: 400 },
  { name: 'Snacks', value: 300 },
  { name: 'Meals', value: 300 },
  { name: 'Desserts', value: 200 }
]

export function CategoryDistributionChart() {
  const [isSmallScreen, setIsSmallScreen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const pieRadius = isSmallScreen ? 80 : 100

  return (
    <motion.div
      className="bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-9 border border-[#1f1f1f] mx-4 sm:mx-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 1 }}
    >
      <h2 className="text-base md:text-lg font-medium mb-4 text-gray-100 text-center md:text-left">
        Category Distribution
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataCategory}
              cx="50%"
              cy="50%"
              outerRadius={pieRadius}
              labelLine={false}
              dataKey="value"
              label={({ name, percent }) =>
                `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
              }
            >
              {dataCategory.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLOR[index % COLOR.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(31, 41, 55, 0.8)',
                borderColor: '#374151',
                fontSize: '12px',
                padding: '8px'
              }}
              itemStyle={{ color: '#9ca3af' }}
            />
            <Legend
              iconType="circle"
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{ color: '#9ca3af', fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
