import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import EnquiryList from '@/components/dashboard/enquiry/EnquiryList';

const page = async () => {
  return (
      <>
        <DashboardLayout>
          <EnquiryList />
        </DashboardLayout>   
      </>
  )
}

export default page
