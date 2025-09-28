import React from 'react'
import SideBar from './SideBar'
import ChatWindow from './ChatWindow'

function Layout() {
  return (
    <div className='bg-[#1b1c1d] min-h-[100vh] text-white flex'>
        <SideBar />
        <ChatWindow />
    </div>
  )
}

export default Layout