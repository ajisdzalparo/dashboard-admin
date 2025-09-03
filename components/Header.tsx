'use client'

import React from 'react'
import Image from 'next/image'
import User from '@/public/images/user.svg'
import { Bell } from 'lucide-react'

function Header() {
  return (
    <React.Fragment>
      <header className="bg-[#1e1e1e] shadow-lg border-b border-[#1f1f1f] mx-4 sm:mx-6 lg:mx-8 mt-4 rounded-lg">
        <div className="mx-auto py-4 px-4 sm:px-6 flex items-center justify-between">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-300">
            Dashboard
          </h1>

          <div className="flex items-center space-x-3 sm:space-x-6">
            <div className="relative">
              <Bell className="w-5 h-5 sm:w-7 sm:h6 cursor-pointer hover:text-white" />
            </div>

            <Image
              src={User}
              alt="country-flag"
              width={25}
              height={25}
              className="h-8 w-8 border rounded-full bg-white"
            />

            <span className="hidden sm:block text-gray-100 font-medium">
              Ajis Dzalparo
            </span>
          </div>
        </div>
      </header>
    </React.Fragment>
  )
}

export default Header
