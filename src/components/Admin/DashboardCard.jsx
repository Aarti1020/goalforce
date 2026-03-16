import React from 'react'

const DashboardCard = ({ title, value, color }) => {
  return (
    <div className={`${color} rounded-3xl p-6 flex justify-between items-center shadow-md`}>
    <div>
      <h3 className="text-white font-medium mb-2">{title}</h3>
      <p className="text-white text-2xl font-bold">{value}</p>
    </div>
    <div className="w-12">
      <div className="flex flex-col items-end gap-1">
        <div className="w-2 h-4 bg-white/30 rounded"></div>
        <div className="w-2 h-6 bg-white/40 rounded"></div>
        <div className="w-2 h-8 bg-white/50 rounded"></div>
        <div className="w-2 h-10 bg-white/60 rounded"></div>
      </div>
    </div>
  </div>
  )
}

export default DashboardCard
