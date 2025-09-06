"use client"

import React, { Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Content from './Content'
import Navbar from '../../../components/Navbar'
import Sidebar from '../../../components/Sidebar'

export default function Page() {
  return (
    <div className="bg-gray-200 min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-4 overflow-auto">
          <Suspense fallback={<div>Loading...</div>}>
            <PageContent />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

function PageContent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const plan_id_from_query = searchParams ? searchParams.get('plan_id') : null
  const plan_id_from_path = pathname ? pathname.split('/').pop() : null

  const plan_id = plan_id_from_query || plan_id_from_path || 'default_plan_id'

  return <Content plan_id={plan_id} />
}
