import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import ProfileContainer from '@/components/dashboard/jobs/job-seaker-profile/ProfileContainer';

const page = async () => {

  return (
        <>
          <DashboardLayout>
            <ProfileContainer />
          </DashboardLayout>   
        </>
  )
}

export default page