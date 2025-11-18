import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import JobListing from '@/components/dashboard/jobs/my-jobs/JobList'
const page = () => {
    return (
        <DashboardLayout>
           <JobListing/>
        </DashboardLayout>
    )
}

export default page
