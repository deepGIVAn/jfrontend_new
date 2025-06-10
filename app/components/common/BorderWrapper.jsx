// import React from 'react'

const BorderWrapper = ({ children }) => {
  return (
    <div className="bg-white/20 p-1.5 relative rounded-2xl overflow-hidden w-full h-full">
      {children}
    </div>
  )
}

export default BorderWrapper