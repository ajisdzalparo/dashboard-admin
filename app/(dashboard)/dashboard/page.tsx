'use client'
import React from 'react'
import { motion } from 'motion/react'

// Components
import { StatCard } from '@/components/StatCard'
import { DollarSign, ShoppingBag, SquareActivity, Users } from 'lucide-react'
import { SalesOverviewChart } from '@/components/SalesOverviewChart'
import {CategoryDistributionChart} from '@/components/CategoryDistributionChart'

export default function OverviewPage() {
  return (
    <React.Fragment>
      <main className="flex-1 overflow-auto relative z-10">
        <div className="mx-auto py-6 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <StatCard name="Total Sales" icon={DollarSign} value="$43.432" />
            <StatCard name="Total Clients" icon={Users} value="1,000" />
            <StatCard name="Total Products" icon={ShoppingBag} value="500" />
            <StatCard name="Stock" icon={SquareActivity} value="$43.432" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SalesOverviewChart />
            <CategoryDistributionChart />
          </div>
        </div>
      </main>
    </React.Fragment>
  )
}
