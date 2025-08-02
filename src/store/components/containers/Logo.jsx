import React from 'react'

function Logo({ width = '100px', height = '100px' }) {
  return (
    <div style={{ width, height }} className="flex items-center justify-center">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Blox
      </h1>
    </div>
  )
}

export default Logo
