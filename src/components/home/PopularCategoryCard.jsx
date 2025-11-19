"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { category_icon_image_path } from "@/constants";
import { category_main_url_path } from "@/constants";
import style from "./home.module.css"
import { truncateWords } from "@/utils/truncketWord";

export default function Card({ data }) {
    if (!data) return null;

    return (
        <>
            {/* Desktop View */}
            <article className={`${style.category_popular} col-xl-3 col-md-4 col-sm-6 col-6 d-none d-sm-block`}>
                <div className="card category-popular border-0 shadow-sm">
                    <div className="card-body">
                        <h5 className="catName mb-3">
                            <Link
                                href={`${category_main_url_path}${data.category_key}`}
                                title={data.category_name}
                                className="d-flex align-items-center"
                            >
                                <div className="category-box-icon flex-shrink-0">
                                    <Image
                                        src={`${category_icon_image_path}${data.category_icon}`}
                                        alt={data.category_name}
                                        height={28}
                                        width={28}
                                    />
                                </div>
                                <div className="flex-grow-1 ps-2">
                                    {data.category_name} <small></small>
                                </div>
                            </Link>
                        </h5>

                        <ul className="list list-1 small">
                            {data.ads.slice(0, 4).map((sub, i) => (
                                <li key={i}>
                                    <Link href={sub?.project_url}>{truncateWords(sub?.project_title, 5)}</Link>
                                </li>
                            ))}
                        </ul>

                        <p>
                            <Link href={`${category_main_url_path}${data.category_key}`} className="fw-medium fs-6">
                                <i className="bi bi-arrow-right fs-5"></i> View All in {data.category_name}
                                {data.title}
                            </Link>
                        </p>
                    </div>
                </div>
            </article>

        </>
    );
}
