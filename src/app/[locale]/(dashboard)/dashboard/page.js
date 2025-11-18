import React from 'react'
import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import Statistics from '@/components/dashboard/dashboard/Statistics';
import Adsmodification from '@/components/dashboard/dashboard/Adsmodification';
import JobInterviews from '@/components/dashboard/dashboard/JobInterviews';
import DashBoardContainer from '@/components/dashboard/dashboard/DashBoardContainer';

import { getData } from '@/libs/getData';

const page = async () => {
  return (
        <>
          <DashboardLayout>
             <DashBoardContainer/>
          </DashboardLayout>   
        </>
  )
}
export default page
