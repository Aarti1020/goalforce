import React from 'react'
import DashboardCard from './DashboardCard'
import Sidebar from '../Sidebar'


const AdminPanel = ({user}) => {
  return (
<div className='flex'>
<Sidebar isAdmin={user ? user.isAdmin : true}/>
     <div className="flex-1 p-8 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Member" 
          value="118" 
          color="bg-orange-400"
        />
        <DashboardCard 
          title="Active Member" 
          value="62" 
          color="bg-purple-400"
        />
        <DashboardCard 
          title="Inactive Member" 
          value="56" 
          color="bg-yellow-300"
        />
        <DashboardCard 
          title="Level Bonus" 
          value="7458.00" 
          color="bg-cyan-400"
        />
        
        <DashboardCard 
          title="Leadership Bonus" 
          value="0.00" 
          color="bg-orange-400"
        />
        <DashboardCard 
          title="ROI Bonus" 
          value="0.00" 
          color="bg-purple-400"
        />
        <DashboardCard 
          title="Royalty Bonus" 
          value="0.00" 
          color="bg-yellow-300"
        />
        <DashboardCard 
          title="Salary Bonus" 
          value="0.00" 
          color="bg-cyan-400"
        />
        
        <DashboardCard 
          title="Total Fund" 
          value="1000.00" 
          color="bg-orange-400"
        />
        <DashboardCard 
          title="Pending Withdrawal" 
          value="200.00" 
          color="bg-purple-400"
        />
        <DashboardCard 
          title="Approved Withdrawal" 
          value="300.00" 
          color="bg-yellow-300"
        />
        <DashboardCard 
          title="Total Feedback" 
          value="0" 
          color="bg-cyan-400"
        />
        
        <DashboardCard 
          title="Total Support" 
          value="0" 
          color="bg-orange-400"
        />
      </div>
    </div> 
    
    </div>
  )
}

export default AdminPanel 