import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import AppliedJobsContainer from '@/components/applied-jobs/AppliedJobsContainer'
import React from 'react'

const page = () => {
    return (
        <DashboardLayout>
           <AppliedJobsContainer />
        </DashboardLayout>
    )
}

export default page
