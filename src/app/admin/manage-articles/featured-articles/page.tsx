import React from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Content from './Content';

export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <div className="bg-gray-200 min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-4 overflow-auto">
          <Content />
         
        </div>
      </div>
    </div>
  );
}
