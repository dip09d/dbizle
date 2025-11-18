import React from 'react'
import { getData } from '@/libs/getData'


const FeaturedAds = async () => {
    const { data, error } = await getData({ url: `/get_featured_ads` })

    const featuredData = data?.all_projects || [];
    const translations = {};

    if (featuredData?.length == 0) {
        return null;
    }

    return (
        <div className="section recent-ads">
            <div className="container">
                <div className="section-headline centered">
                    <h2>{translations?.featured_ads || "Featured Advertisements"}</h2>
                </div>
                <div className="row">
                    {featuredData && featuredData?.length > 0 ? (
                        featuredData.map((ad, index) => (
                            <article className="col-lg-3 col-md-4 col-sm-6 col-12">
                                <div className="card card-ads" key={ad?.project_id}>
                                    <div className="card-image">
                                        <a
                                            href={`/item/${ad?.project_url}`}
                                            title={ad?.project_title || "No title"}
                                        >
                                            <Image
                                                src={ad.images?.[0] || noImg}
                                                alt={ad?.project_title || "No image available"}
                                                className="card-img-top"
                                                width={300}
                                                height={200}
                                            />
                                        </a>
                                    </div>
                                    <div className="card-body">
                                        <h4 className="card-title">
                                            <a
                                                href={`/item/${ad?.project_url}`}
                                                title={ad?.project_title || "No title"}
                                            >
                                                {ad?.project_title || "No name available"}
                                            </a>
                                        </h4>
                                        <p className="text-muted mb-2">
                                            <span>{ad?.category_name || "No category"}</span>
                                        </p>
                                        <p className="mb-2 text-muted location">
                                            <i
                                                className="icon-feather-map-pin"
                                                aria-hidden="true"
                                            ></i>{" "}
                                            {ad?.location_locality || "No location available"}
                                        </p>

                                        <div className="freelancer-details-list">
                                            <ul>
                                                <li>
                                                    <i
                                                        className="icon-feather-eye"
                                                        aria-hidden="true"
                                                    ></i>{" "}
                                                    {ad?.no_of_views || 0}{" "}
                                                    {translations?.recent_ads || "views"}
                                                </li>
                                                <li>
                                                    <i
                                                        className="icon-feather-calendar"
                                                        aria-hidden="true"
                                                    ></i>{" "}
                                                    {ad?.posted_time || "No time available"}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="text-center p-2 m-3">
                            {translations?.recent_ads || "No recent ads available"}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FeaturedAds
