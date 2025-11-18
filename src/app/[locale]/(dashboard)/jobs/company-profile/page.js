import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import CompanyProfileContainer from '@/components/dashboard/jobs/company-profile/CompanyProfileContainer'
import React from 'react'

const page = () => {
  return (
    <DashboardLayout>
        <CompanyProfileContainer />
    </DashboardLayout>
  )
}

export default page
