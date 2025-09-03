'use client'

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

export function Button({
  children,
  onClick,
  disabled,
  variant = 'primary',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col justify-center m-2 p-2 rounded-md text-white font-medium hover:bg-gray-700 transition-colors duration-300 ${className} ${
        variant === 'primary' ? 'bg-blue-600' : 'bg-gray-600'
      }`}
      {...rest}
    >
      {children}
    </button>
  )
}
