
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import MyAdsList from '@/components/advertisements/MyAdsList'
import React from 'react'

const page = () => {
  return (
    <DashboardLayout>
      <MyAdsList />
    </DashboardLayout>
  )
}

export default page
