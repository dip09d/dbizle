import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import ContactInfo from '@/components/dashboard/settings/ContactInfo'

const page = () => {
    return (
        <DashboardLayout>
               <ContactInfo/>
        </DashboardLayout>
    )
}

export default page
