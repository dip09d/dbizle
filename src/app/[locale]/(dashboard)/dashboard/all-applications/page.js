import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import AllApplicationContainer from '@/components/all-applications/AllApplicationContainer'
import React from 'react'

const page = () => {
    return (
        <DashboardLayout>
           <AllApplicationContainer />
        </DashboardLayout>
    )
}

export default page
