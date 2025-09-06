import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Content from './Content';
import Data_ISR from './Data_ISR';

export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-4 overflow-auto">
          <Content />
          <Data_ISR />
        </div>
      </div>
    </div>
  );
}
