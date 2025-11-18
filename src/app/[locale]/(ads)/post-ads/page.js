import LoginLayout from '@/components/layouts/LoginLayout'
import PostAdsFormWrapper from '@/components/post-ads/PostAdsFormWrapper'
import React, { Suspense } from 'react'
import { cookies } from 'next/headers'

const page = async () => {
    const cookieStore = await cookies();
    return (
         <LoginLayout cookieStore={cookieStore}>
            <Suspense>
            <PostAdsFormWrapper />
            </Suspense>
        </LoginLayout>
    )
}

export default page;