import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import PasswordSettings from '@/components/dashboard/settings/PasswordSettings'

const page = () => {
    return (
        <DashboardLayout>
              <PasswordSettings/>
        </DashboardLayout>
    )
}

export default page
