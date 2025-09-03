'use client'
import React from 'react'
import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import { useProducts } from '@/apis/product'

function ProductTable() {
  const { data: products = [], isLoading, isError } = useProducts()

  if (isLoading) return <p className="text-gray-300">Loading...</p>
  if (isError) return <p className="text-red-400">Failed to fetch products</p>

  return (
    <motion.div
      className="flex flex-col bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-9 mx-4 sm:mx-0 border border-[#1f1f1f]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 1 }}
    >
      <h2 className="text-lg md:text-xl font-medium mb-4 text-gray-100 text-center md:text-left">
        Product List
      </h2>

      {/* Search input */}
      <div className="relative w-full md:w-auto mb-4">
        <input
          type="text"
          placeholder="search product..."
          className="bg-[#2f2f2f] text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-gray-500 transition duration-200 text-sm"
        />
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              {[
                'Name',
                'Product ID',
                'Category',
                'Price',
                'Stock',
                'Discount',
                'Actions'
              ].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider hidden sm:table-cell"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-700 text-gray-200">
            {products.map((product) => (
              <motion.tr
                key={product.product_id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
              >
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4">{product.product_id}</td>
                <td className="px-6 py-4">{product.category}</td>
                <td className="px-6 py-4">${product.price}</td>
                <td className="px-6 py-4">
                  {product.availability ? 'Available' : 'Out of Stock'}
                </td>
                <td className="px-6 py-4">{product.discount}%</td>
                <td className="px-6 py-4">
                  <button className="text-blue-400 hover:underline">
                    View
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default ProductTable
