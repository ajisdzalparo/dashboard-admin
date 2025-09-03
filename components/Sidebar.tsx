'use client'

import React, { useEffect, useState } from 'react'
import { AdminMenu } from '@/constant/routes'
import Link from 'next/link'
import { Menu } from 'lucide-react'

function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <React.Fragment>
      <div
        className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink-0 ${
          isSidebarOpen ? ' w-64' : 'w-20'
        }`}
      >
        <div className="h-full bg-[#1e1e1e] backdrop-blur-md flex flex-col border-r border-[#2f2f2f]">
          <div className="ms-5 flex items-center space-x-2 mt-4">
            <button
              className="p-2 max-w-fit cursor-pointer rounded-full hover:bg-[#2f2f2f] transition-colors duration-300 m-4"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={24} />
            </button>

            <h1
              className={`text-xl font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-gray-200 transition-opacity duration-300 ${
                isSidebarOpen ? 'opacity-100' : 'opacity-0 overflow-hidden'
              }`}
            >
              POS Cafe
            </h1>
          </div>

          {/* Menu Items */}
          <nav className="flex flex-col mt-5">
            {AdminMenu.map((menu, index) => {
              const IconComponent = menu.icon as React.ElementType
              return (
                <Link href={menu.path} key={index} className="w-full px-3">
                  <div className="flex items-center space-x-3 px-4 py-4 hover:bg-[#2a2a2a] rounded-md cursor-pointer">
                    <IconComponent size={24} style={{ minWidth: '24px' }} />
                    <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                      {menu.name}
                    </span>
                  </div>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </React.Fragment>
  )
}

export default Sidebar
