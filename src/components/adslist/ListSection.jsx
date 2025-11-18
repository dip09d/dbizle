"use client";
import React, { useEffect, useRef, useState, useMemo } from 'react'
import ListTopSection from './ListTopSection';
import MainListSection from './MainListSection';
import { callApi } from '@/utils/callApi';
import { useParams, useSearchParams } from 'next/navigation';
import { slugArrToObj } from '@/utils/buildAdsListUrl';
import FullPageLoader from './FullPageLoader';

const ListSection = () => {
  const searchParams = useSearchParams();
  const { slug } = useParams();
  const queryParams = Object.fromEntries(searchParams?.entries());
  const slugObject = slugArrToObj(slug || []);
  const [adsList, setAdsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paginationData, setpaginationData] = useState({
    current_page: 0,
    total_page: 0
  });
  const [fullResponse, setFullResponse] = useState()
  

  const paramsObject = useMemo(() => {
    return { ...queryParams, ...slugObject };
  }, [slug, searchParams]);

  const isFetching = useRef(false);


  const getAddList = async () => {
    if (isFetching.current) return;

    isFetching.current = true;
    setLoading(true);
    try {
      const res = await callApi({
        api: `/load_ads_list`,
        method: 'POST',
        data: paramsObject,
        is_app_url: true
      })
      if (res && res?.status == 1) {
        setpaginationData({
          current_page: res?.data?.current_page || 0,
          total_page: res?.data?.total_page || 0
        })
        setFullResponse(res.data);
        setAdsList(res?.data?.list || []);
      }
    } catch (error) {
      console.error(error?.message || "Something went wrong");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 500)
      isFetching.current = false;
    }
  }

  useEffect(() => {
    if (typeof window != 'undefined') {
      getAddList();
    }
  }, [paramsObject])


  return (
    <>
    <FullPageLoader loading={loading} />
    <div className='container-lg ng-star-inserted'>
      <ListTopSection fullRes={fullResponse} />
      <MainListSection loading={loading} adsList={adsList} paginationData={paginationData} />
    </div>
    </>
  )
}

export default ListSection;
