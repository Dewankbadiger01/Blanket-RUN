import React from 'react'
import Sidebar from './components/Layout/Sidebar'
import Dashboard from './components/Dashboard/Dashboard'

const App = () => {
  return (
    <div className="min-h-screen flex bg-[#F8F7F2]">
      <Sidebar/>
      <Dashboard/>
    </div>
  )
}

export default App
