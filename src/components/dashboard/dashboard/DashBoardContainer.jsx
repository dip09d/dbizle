'use client';
import React, { useEffect, useState } from 'react';
import Statistics from './Statistics';
import Adsmodification from './Adsmodification';
// import JobInterviews from './JobInterviews';
import JobInterviews from './JobInterviews';
import TopAdViews from './TopAdViews';
import { callApi } from '@/utils/callApi';

const DashBoardContainer = () => {

    const [dashboardData, setDashboardData] = useState(null);


    const getDashBoardData = async () => {
        try {

            const res = await callApi({
                api: '/dashboard',
                method: 'GET'
            });
            if (res) {
                setDashboardData(res)
            }

        } catch (error) {
            console.error(error.message || 'Something Went Wrong')
        }
    }

    useEffect(() => {
        if (typeof window != 'undefined') {
            getDashBoardData();
        }
    }, [])
//    console.log('job_list',dashboardData?.job_list);
    return (
        <>
            <Statistics data={dashboardData} />
            <Adsmodification data={dashboardData} />
            <JobInterviews data={dashboardData?.job_list || []}/>
            <TopAdViews />
        </>
    );
};

export default DashBoardContainer;
