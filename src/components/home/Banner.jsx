import React from "react";
import Link from "next/link";
import BannerForm from "./BannerForm";
import Image from "next/image";

export default function Banner({ categoryList = [], t, style }) {
  return (
    <div
      className={`${style.intro_banner} banner`}
      // data-background-image="https://beta.dbizle.com/userupload/banner/01b1bced89919c509ae0f097ab6860f2.jpg"
    >
      <div className="container-lg">
        <div className="banner-headline text-center">
          <h1 className="h2">{t?.banner_heading || "Post and Find Classified Ads in UAE!"}</h1>
          <h5>
            {t?.banner_paragraph || "Post free Classified Ads for jobs, cars, housing, apartments and more..."}
          </h5>
        </div>
        <BannerForm categoryList={categoryList} />
      </div>
      <div className="background_image_container">
        <Image
          src="https://beta.dbizle.com/userupload/banner/01b1bced89919c509ae0f097ab6860f2.jpg"
          alt="Banner"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
      </div>
    </div>
  );
}
