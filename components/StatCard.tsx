import React from "react";
import { motion } from "motion/react";

interface props {
	name: string
	icon: React.ElementType
	value: string
}

export function StatCard({ name, icon: Icon, value }: props) {
	return (
		<motion.div
			className="bg-[#1e1e1e] backdrop-blur-md overflow-hidden shaddow-lg rounded-xl border border-[#1f1f1f] mx-4 sm:mx-0"
			whileHover={{ y: -5, boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.5)' }}
		>
			<div className="px-4 py-5 sm:p-6">
				<span className="flex items-center text-sm font-medium text-gray-400">
					<Icon className="text-gray-400 mr-2" size={20} />
					{name}
				</span>

				<p className="mt-1 text-3xl font-semibold text-gray-200">{value}</p>
			</div>
		</motion.div>
	)
}