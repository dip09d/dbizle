import React from 'react'
import FavoriteList from '@/components/dashboard/favorites/FavoriteList';
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'

const page = () => {


  return (
      <>
        <DashboardLayout>
          <FavoriteList />
        </DashboardLayout>   
      </>
  )
}

export default page