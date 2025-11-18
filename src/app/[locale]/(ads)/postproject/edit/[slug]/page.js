import ProjectEditForm from '@/components/advertisements/ProjectEditForm';
import MainLayout from '@/components/layouts/MainLayout';
import { getData } from '@/libs/getData';
import React, { Suspense } from 'react'
import { cookies } from 'next/headers';
import Header from '@/components/header/Header';
import "react-quill-new/dist/quill.snow.css";

const Page = async ({ params }) => {
  const cookieStore = await cookies();
  const { slug } = await params;
  const { data } = await getData({ url: `/edit_ads?originatesoft_lang=en&member_id=1`, params: { dataid : slug}, cookieStore: cookieStore})

  return (
    <>
    <Header cookieStore={cookieStore} />
    <section className='section'>
        <div className='container'>
          <Suspense>
          <ProjectEditForm id={slug} editData={data} />
          </Suspense>
        </div>
      </section>
    </>
  )
}

export default Page;
