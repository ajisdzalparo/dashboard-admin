'use client'
import React from 'react'
import { motion } from 'motion/react'
import { StatCard } from '@/components/StatCard'
import {
  DollarSign,
  ShoppingBag,
  SquareActivity,
  ChartBarStacked
} from 'lucide-react'
import ProductTable from '@/components/ProductTable'

function Page() {
  return (
    <div className="flex-1 overflow-atuo relative z-10">
      <main className="mx-auto py-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
        >
          <StatCard name="Total Sales" icon={ShoppingBag} value="$43.432" />
          <StatCard name="Total Stock" icon={SquareActivity} value="1,000" />
          <StatCard name="Total Sold" icon={DollarSign} value="500" />
          <StatCard
            name="Total Categories"
            icon={ChartBarStacked}
            value="$43.432"
          />
        </motion.div>

				<ProductTable />
      </main>
    </div>
  )
}

export default Page
