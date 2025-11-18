
"use client";
import useFetch from '@/hoocks/useFetch';
import React, { useEffect } from 'react'
import Image from 'next/image';

const CategorySection = ({ formData, setFormData, onNext }) => {
    const url = formData?.state_key ? `/get_all_category?originatesoft_location=${formData.state_key}` : '';
    const { data: categoryList, loading } = useFetch({ api: url })
    //     useEffect(() => {
    //     if(typeof window !== "undefined") {
    //         console.log("category use effect ran");
    //     }
    // }, [])

    if(loading || !categoryList || categoryList?.length == 0) {
        return null;
    }

    const handleSelectCategory = (category) => {
        setFormData(prev => {
            return {
                ...prev,
                category_id: category?.category_id,
                category_key: category?.category_key,
                category_name: category?.category_name
            }
        })
        onNext();
    }

    return (
        <div className="card border-0 shadow-sm postAds">
            <div className="card-body">
                <div className="text-center mb-3">
                    <h4>What are you listing?</h4>
                    <p className="text-muted">Select which category your ad fits into</p>
                </div>

                <ul className="categoryThumb firstCat">
                    {!loading && categoryList?.map((cat, i) => {
                        return (
                            <li key={`${cat?.category_id}_${i}`} onClick={() => handleSelectCategory(cat)}>
                                <a role="button" >
                                    <Image
                                        src={cat?.category_icon_web}
                                        alt=""
                                        height="48"
                                        width="48"
                                        priority
                                    />
                                    <span>{cat?.category_name}</span>
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>

    )
}

export default CategorySection