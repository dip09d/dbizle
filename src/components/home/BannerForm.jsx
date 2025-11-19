"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const BannerForm = ({ categoryList = [] }) => {
  const [activeTab, setActiveTab] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const router = useRouter();

  // Prepare categories with an “All” tab at the top
  const categories = [
    { category_id: "all", category_name: "All", category_icon_web: "" },
    ...categoryList,
  ];

  // Generate suggestions dynamically
  useEffect(() => {
    const delay = setTimeout(() => {
      if (keyword.trim().length > 1) {
        let generatedSuggestions = [];

        if (activeTab === "all") {
          // Show keyword in all categories
          generatedSuggestions = categories
            .filter((cat) => cat.category_id !== "all")
            .map((cat) => ({
              text: `${keyword} in ${cat.category_name}`,
              link: `https://beta.dbizle.com/ads-list/${cat.category_key
                ?.toLowerCase()
                ?.replace(/ /g, "-")}-c-${cat.category_id}?term=${encodeURIComponent(keyword)}`,
            }));
        } else {
          // Show keyword in selected category only
          const selected = categories.find((cat) => cat.category_id === activeTab);
          if (selected) {
            generatedSuggestions = [
              {
                text: `${keyword} in ${selected.category_name}`,
                link: `https://beta.dbizle.com/ads-list/${selected.category_key
                  ?.toLowerCase()
                  ?.replace(/ /g, "-")}-c-${selected.category_id}?term=${encodeURIComponent(keyword)}`,
              },
            ];
          }
        }

        setSuggestions(generatedSuggestions);
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [keyword, activeTab, categoryList]);

  const handleCategoryClick = (id) => setActiveTab(id);

  const handleSearchBtnClick = (e) => {
    e.preventDefault();
    router.push(`/ads-list`)

  }

  return (
    <div className="searchBox">
      {/* Category Tabs */}
      <ul>
        {categories.map((cat, i) => (
          <li key={cat.category_id}>
            <Link
              href="#"
              className={`categotyTab ${activeTab === cat.category_id ? "active" : ""}`}
              onClick={() => handleCategoryClick(cat.category_id)}
            >
              {cat.category_icon_web && (
                <span>
                  <img
                    src={cat.category_icon_web}
                    alt={cat.category_name}
                    height="24"
                    width="24"
                    className="js-lazy-image centered"
                  />
                </span>
              )}
              <span className={`catName ${i == 0 ? 'd-block m-0' : ''}`}>{cat.category_name}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Search Form */}
      <form id="filter_form" name="filter_form" onSubmit={(e) => e.preventDefault()}>
        <div className="intro-banner-search-form home-search">
          <div className="intro-search-field input-with-icon position-relative">
            <i className="bi bi-search"></i>
            <input
              type="text"
              className="form-control form-control-lg"
              id="intro-keywords"
              name="term"
              placeholder="Enter Keyword"
              autoComplete="off"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />

            {/* Suggestions Dropdown */}
            {suggestions.length > 0 && (
              <div className="search-down" id="auto-search">
                <ul className="mb-0" id="search-suggestions">
                  {suggestions.map((item, idx) => (
                    <li key={idx}>
                      <Link href={item.link}>
                        <div className="d-flex align-items-center">
                          <div className="ps-2">{item.text}</div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="intro-search-button">
            <Link href="/ads-list" className="btn btn-primary btn-lg">
              Search
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BannerForm;
