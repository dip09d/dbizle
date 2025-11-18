
import React from 'react'
import { getData } from '@/libs/getData'
import { cookies } from 'next/headers';

const AdvertiseData = async () => {
    const cookieStore = await cookies();
    const { data: BannerData, error } = await getData({ url: `/get_all_advertiement_banner`, cookieStore: cookieStore });
    const filteredBanner = BannerData?.list?.filter(banner => banner.page === 'home-page' && banner.position === 'header');

    if (filteredBanner?.length === 0) {
        return null;
    }
    return (
        <div className="ad-banner" style={{ textAlign: 'center' }}>
            {filteredBanner?.map((banner, index) => (
                <div key={index} className="advdata">
                    <a href={banner.ad_url} target="_blank" rel="noopener noreferrer">
                        <img src={banner.ad_image_url || '/assets/images/3d140179c03b7c983bd964630c4708bd.png'} alt="Advertisement" />
                    </a>
                </div>
            ))}
        </div>
    )
}

export default AdvertiseData
