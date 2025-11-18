import React from "react";
import AdvertisementCard from "./AdvertisementCard";
import { ads_noimage } from "@/constants";
export default function PopularSection({categoryKey, title, ads }) {
    if (!ads || ads.length === 0) return null;
    return (
        <section className="section bg-light">
            <div className="container-lg">
                {/* Section Headline */}
                <div className="section-headline">
                    <h3>Popular in {title}</h3>
                </div>

                {/* Cards Grid (same as your design) */}
                <div className="row row-cols-xl-5 row-cols-md-4 row-cols-sm-3 row-cols-2 g-3">
                    {ads.map((ad, index) => {

                        const price = ad.price_currency && ad.price ? `${ad.price_currency} ${parseInt(ad.price).toLocaleString()}` : null;

                        return (
                            <div key={index} className="col">
                                <AdvertisementCard
                                    data={{
                                        title: ad.project_title,
                                        price: price,
                                        image: ad.images?.[0]??ads_noimage,
                                        link: '/item/' + ad.project_url,
                                        category: ad.category_subchild_name || ad.category_name,
                                        location: ad.location_locality || ad.state_name,
                                    }}
                                />
                            </div>
                        )
                    }
                    )}
                </div>
            </div>
        </section>
    );
}
