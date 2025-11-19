import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import DashBoardContainer from '@/components/dashboard/dashboard/DashBoardContainer';


const page = async () => {
  return (
        <>
          <DashboardLayout>
             <DashBoardContainer/>
          </DashboardLayout>   
        </>
  )
}
export default page
