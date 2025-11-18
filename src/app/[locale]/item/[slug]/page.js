import React from "react";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import Link from "next/link";
import Image from "next/image";
import MainDetails from "@/components/details/ProfileDetails";
import ProfileDetails from "@/components/details/MainDetails";
import { getData } from "@/libs/getData";
import { cookies } from "next/headers";
export default async function ItemPage({ params }) {

    const cookieStore = await cookies();
    const authToken = cookieStore.get('authToken')?.value || '';
    const { slug } = await params;
    const { data, error } = await getData({ url: `/get_ads_details?project_url=${slug}`, cookieStore });
    // jjlet dynamicUrl = [];
    const appendCategoryToArray = (location, category) => {
        const categoryArray = [];

        // Generate location URL if location exists
        if (location?.state_name && location?.location_state) {
            let stateUrl = `${location.state_name}-sl-${location.location_state}`;
            categoryArray.push({
                id: location.location_state,
                key: location.state_key,
                name: location.state_name,
                url: stateUrl,
            });
        }


        // Generate category URL
        let categoryUrl = "";
        if (
            category.category_name &&
            category.category_id &&
            category.category_key
        ) {
            categoryUrl = `${category.category_key}-c-${category.category_id}`;
            categoryArray.push({
                id: category.category_id,
                key: category.category_key,
                name: category.category_name,
                url: categoryUrl,
            });
        }

        // Generate subcategory URL (includes category URL)
        if (
            category.category_subchild_name &&
            category.category_subchild_id &&
            category.category_subchild_key
        ) {
            const subcategoryUrl = `${category.category_subchild_key}-sc-${category.category_subchild_id}`;
            const subcategoryFullUrl = location
                ? `${location.state_name}-sl-${location.location_state}/${categoryUrl}/${subcategoryUrl}`
                : `${categoryUrl}/${subcategoryUrl}`;
            categoryArray.push({
                id: category.category_subchild_id,
                key: category.category_subchild_key,
                name: category.category_subchild_name,
                url: subcategoryFullUrl,
            });
        }

        // Generate sub-subcategory URL (includes category and subcategory URLs)
        if (
            category.category_sub_subchild_name &&
            category.category_sub_subchild_key
        ) {
            const subSubcategoryUrl = `${category.category_subchild_key}-sc3-${category.category_sub_subchild_key}-${category.category_subchild_level_3_id}`;
            const subSubcategoryFullUrl = location
                ? `${location.state_name}-sl-${location.location_state}/${categoryUrl}/${category.category_subchild_key}-sc-${category.category_subchild_id}/${subSubcategoryUrl}`
                : `${categoryUrl}/${category.category_subchild_key}-sc-${category.category_subchild_id}/${subSubcategoryUrl}`;
            categoryArray.push({
                id: category.category_subchild_level_3_id,
                key: category.category_sub_subchild_key,
                name: category.category_sub_subchild_name,
                url: subSubcategoryFullUrl,
            });
        }

        // setBrowsingResultIn(categoryArray);
        return categoryArray
        // console.log('categoryArray',categoryArray)
    };


    const dynamicUrl = appendCategoryToArray(data.projectData.project_location, data.projectData.project_category)
    return (
        <>
            <Header cookieStore={cookieStore} />
            <section className="section pt-3">
                <div className="container-lg">
                    <div className="row">
                        <aside className="col-xxl-9 col-lg-8 col-12">
                            <ol className="breadcrumb">
                                <li className="me-3">
                                    <button

                                        className="btn btn-back"
                                        title="Back to Search"
                                    >
                                        <i className="ri-arrow-left-line fs-4"></i>
                                    </button>
                                </li>
                                {dynamicUrl?.map((item, i) => {
                                    return (
                                        <React.Fragment key={i}>
                                            <li className="breadcrumb-item">
                                                <Link href={`/ads-list/${item?.url}`} key={i}>
                                                    {item?.name}
                                                </Link>
                                            </li>
                                        </React.Fragment>
                                    );
                                })}
                                <li className="breadcrumb-item active">Details</li>
                            </ol>
                        </aside>

                        <aside className="col-xxl-3 col-lg-4 col-12">
                            <h6 className="text-end">
                                <i className="ri-hashtag"></i> ID: <span> {data?.projectData?.project?.project_id}</span>
                            </h6>
                        </aside>
                    </div>
                    <div className="frontGallery-property mb-2">
                        <div className="row gx-3">
                            {Array.isArray(data?.projectData?.project_files) &&
                                data.projectData.project_files.length > 0 ? (
                                <>
                                    {/* Main Image */}
                                    <article className="col-md-8">
                                        <a
                                            className="d-block mb-3"
                                            href="#"
                                            data-bs-toggle="modal"
                                            data-bs-target="#galleryModal"
                                        >
                                            <Image
                                                src={data.projectData.project_files[0]}
                                                alt="Main Image"
                                                className="rounded-3 w-100"
                                                priority
                                                width={800}
                                                height={500}
                                            />
                                        </a>
                                    </article>

                                    {/* Side Images */}
                                    {data.projectData.project_files.length > 0 && (
                                        <article className="col-md-4">
                                            <div className="row gx-3">
                                                {data.projectData.project_files.slice(1, 2).map((img, index) => (
                                                    <article key={index} className="col-md-12 col-6">
                                                        <a
                                                            className={`d-block mb-3 ${index === 1 ? 'more-photos' : ''}`}
                                                            href="#"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#galleryModal"
                                                        >
                                                            <Image
                                                                src={img}
                                                                alt={`Gallery Image ${index + 1}`}
                                                                className="rounded-3 w-100"
                                                                width={400}
                                                                height={250}
                                                            />
                                                        </a>
                                                    </article>
                                                ))}
                                            </div>
                                        </article>
                                    )}
                                </>
                            ) : (
                                <p>No images found</p>
                            )}
                        </div>
                    </div>

                    <div className="row ad-details">
                        <ProfileDetails data={data} />
                        <MainDetails data={data} authToken={authToken} />
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
