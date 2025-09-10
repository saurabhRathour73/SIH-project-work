import React from 'react'
import LoginPage from './Components/LoginPage'
import SignupPage from './Components/SignupPage'
import Dashboard from './Components/DashboardPage'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'

const App = () => {
  return (
    <div className='flex h-auto bg-[#0C7FDA] justify-between '>
     <div className='h-auto bg-white'>
      <Sidebar/>
     </div>
     <div className='py-5 flex flex-col gap-5'>
      <Navbar/>
      <Dashboard/>
     </div>
    </div>
  )
}

export default App
