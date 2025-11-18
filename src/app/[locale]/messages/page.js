import MainLayout from '@/components/layouts/MainLayout'
import MessageContainer from '@/components/messages/MessageContainer'
import { getData } from '@/libs/getData'
import { cookies } from 'next/headers'
import React from 'react'

const page = async () => {
  const cookieStore = await cookies();
  const { data } = await getData({ url: `/get_conversation_group?member_id=1`, cookieStore: cookieStore});

  return (
    <MainLayout>
      <MessageContainer userList={data?.all_conversation} />
    </MainLayout>
  )
}

export default page
