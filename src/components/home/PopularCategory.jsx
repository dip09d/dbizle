import React from "react";
import Card from "./PopularCategoryCard";
import { getData } from "@/libs/getData";

export default async function PopularCategories({categoryList}) {

  return (
    <section className="section bg-light">
      <div className="container-lg">
        <div className="section-headline">
          <h3>Popular Categories</h3>
        </div>

        <div className="row row-cols-xxl-5 gx-3">
          {categoryList?.popular_caretory_ads?.map((cat, i) => (
            <Card key={i} data={cat} />
          ))}
        </div>
      </div>
    </section>

  );
}
