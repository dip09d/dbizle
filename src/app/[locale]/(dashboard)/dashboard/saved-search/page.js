import React from 'react'
import SavedSearchList from '@/components/dashboard/savedsearch/savedSearchList';
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'

const page = async () => {


  return (
        <>
          <DashboardLayout>
            <SavedSearchList />
          </DashboardLayout>   
        </>
  )
}

export default page