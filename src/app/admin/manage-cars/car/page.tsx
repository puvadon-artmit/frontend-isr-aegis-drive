import React from 'react'
import Content from './Content'
import Navbar from '../../components/Navbar'
import Sidebar from '../../components/Sidebar'

export const dynamic = 'force-dynamic';

export default function page() {
  return (
    <div className="bg-gray-200 min-h-screen flex flex-col">
        <Navbar/>
        <div className="flex flex-1">
        <Sidebar/>
        <div className="flex-1 p-4 overflow-auto">
       
        <Content />
        </div>
       
        </div>
     
    </div>

  )
}