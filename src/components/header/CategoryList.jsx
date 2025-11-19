import React from "react";
import Link from "next/link";
import Image from "next/image";
import style from './header.module.css';

export default function CategoryList({ categoryList }) {
  if (!categoryList || categoryList.length === 0) {
    return null; // nothing to render if empty
  }

  return (
    <div className={style.allCategory}>
      <div className="headerCat">
        <div className="filter-header d-lg-none">
          <h3>
            <i className="icon-feather-x"></i> All Categories
          </h3>
        </div>

        <div className="container-lg">
          <ul className="catMenu">
            {categoryList.map((category) => (
              <li key={category.category_id}>
                <Link
                  href={`https://beta.dbizle.com/home/category/${category.category_key}`}
                  title={category.category_name}
                >
                  {category.category_name}
                </Link>

                {/* Optional: Example mega menu using static structure for now */}
                <div className="mega-menu">
                  <ul className="dropdown">
                    <li>
                      <Link href={category.ads_list}>View Ads</Link>
                      <div className="mega-item">
                        <ul>
                          <li>
                            <Link href={category.sub_category_url}>
                              View Subcategories
                            </Link>
                          </li>
                          <li>
                            <Link href={category.post_ads_url}>
                              Post an Ad
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
