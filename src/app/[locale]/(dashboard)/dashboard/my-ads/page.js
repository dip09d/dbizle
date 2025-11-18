import React, { Suspense } from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'

import MyadsList from '@/components/dashboard/myads/MyadsList'

const page = async () => {
    return (
        <>
          <DashboardLayout>
             
              <MyadsList />
          </DashboardLayout>   
        </>
    )
}

export default page;