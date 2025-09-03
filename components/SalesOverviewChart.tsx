'use client'

import React from 'react'
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line
} from 'recharts'
import { motion } from 'motion/react'

export function SalesOverviewChart() {
  const dataSales = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 4000 },
    { name: 'May', sales: 6000 },
    { name: 'Jun', sales: 7000 },
    { name: 'Jul', sales: 8000 },
    { name: 'Aug', sales: 6000 },
    { name: 'Sep', sales: 7000 },
    { name: 'Oct', sales: 9000 },
    { name: 'Nov', sales: 10000 },
    { name: 'Dec', sales: 11000 }
  ]
  return (
    <motion.div
      className="bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-6 border border-[#1f1f1f] mx-4 sm:mx-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 1 }}
    >
      <h1 className="text-base lg:text-lg font-medium mb-4 text-gray-100 md:text-left text-center">
        Sales Overview
      </h1>

      <div className="h-6 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={dataSales}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid stroke="#2f2f2f" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              stroke="#9ca3af"
              tick={{ fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} width={40} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(31, 41, 55, 0.8)',
                borderColor: '#374151',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#9ca3af' }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
