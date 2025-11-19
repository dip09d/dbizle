import Image from "next/image";
import Link from "next/link";
import React from "react";
import { truncateWords } from "@/utils/truncketWord";
import style from "./home.module.css"

export default function AdvertisementCard({ data }) {
  if (!data) return null;


  
  return (
    <div className={`${style.popular_card} card card-ads ads-thumb-view border-0`}>
      {/* Overview */}
      <div className="card-image">
        <Link href={data.link || "#"} title={data.title}>
          <Image
            src={data.image || "/no-image.png"}
            alt={data.title}
            width={300}
            height={200}
            className="card-img-top js-lazy-image centered"
          />
        </Link>
      </div>

      {/* Details */}
      <div className="card-body">
        <h6 className="text-primary">{data?.price || ''}</h6>
        <h5 className="card-title">
          <Link href={data.link || "#"} title={data.title}>
            {truncateWords(data.title, 5)}
          </Link>
        </h5>
        <ul className="ad-specs fs-813 d-flex flex-wrap column-gap-3 text-muted mb-2"></ul>
        <p className="mb-2">
          <span>{data.category}</span>
        </p>
        <p className="small text-muted location">
          <i className="ri-map-pin-line"></i> {data.location}
        </p>
      </div>
    </div>
  );
}
