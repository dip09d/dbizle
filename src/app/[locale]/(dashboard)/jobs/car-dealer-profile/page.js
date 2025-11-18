import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import CarDealerProfileContainer from '@/components/dashboard/jobs/car-dealer-profile/CarDealerProfileContainer'
import React from 'react'

const page = () => {
  return (
    <DashboardLayout>
        <CarDealerProfileContainer />
    </DashboardLayout>
  )
}

export default page
