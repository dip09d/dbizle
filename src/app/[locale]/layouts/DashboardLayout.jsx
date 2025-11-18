import React, { Suspense } from 'react'
import Header from "@/components/header/Header";
import Footer from '@/components/footer/Footer';
import Sidebar from "@/components/dashboard/Sidebar";
import { cookies } from 'next/headers'
import { getData } from '@/libs/getData'
import { protectRoute } from '@/libs/auth';

export default async function DashboardLayout({ children }) {
    const cookieStore = await cookies();
    protectRoute(cookieStore);
    const { data, error } = await getData({ url: `/get_all_category?show_popular=1`, cookieStore: cookieStore });
    return (
        <>
            <Header cookieStore={cookieStore} />
            <section className="section bg-light">
                <div className="container-lg">
                    <div className="row">
                        <Sidebar />
                        <aside className="col-xl-9 col-lg-8 col-12">

                            {children}

                        </aside>
                    </div>
                </div>
            </section>
            <Footer/>
        </>
    );
}
