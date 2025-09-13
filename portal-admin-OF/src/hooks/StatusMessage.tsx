import React from 'react'

interface StatusMessageProps {
  message: string
  fadeOut: boolean
}

export default function StatusMessage({ message, fadeOut }: StatusMessageProps) {
  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-opacity duration-300 ${
      fadeOut ? 'opacity-0' : 'opacity-100'
    }`}>
      <p className="text-white">{message}</p>
    </div>
  )
}
