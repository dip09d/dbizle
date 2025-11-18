import DashboardLayout from '@/app/[locale]/layouts/DashboardLayout'
import AgentProfileContainer from '@/components/dashboard/jobs/agent-profile/AgentProfileContainer'
import React from 'react'

const page = () => {
  return (
    <DashboardLayout>
        <AgentProfileContainer />
    </DashboardLayout>
  )
}

export default page
