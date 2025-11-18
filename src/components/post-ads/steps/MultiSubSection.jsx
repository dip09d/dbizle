"use client";
import useFetch from "@/hoocks/useFetch";
import React, { useState } from "react";
import SubCategoryList from "../SubCategoryList";
import SubChildCategoryList from "../SubChildCategoryList";
import SubCatSubChild from "../SubCatSubChild";
import { callApi } from "@/utils/callApi";


const MultiSubSection = ({ formData, setFormData, onNext, setFormFields }) => {
  const url =
    formData?.category_key && formData?.state_key
      ? `/post_ads?originatesoft_location=${formData.state_key}&category_key=${formData.category_key}`
      : "";

  const { data: rootCategories, loading } = useFetch({ api: url });

  const [subCatList, setSubCatList] = useState([]);
  const [subSubCatList, setSubSubCatList] = useState([]);
  const [subSubSubCatList, setSubSubSubCatList] = useState([]);
  const [breadcrumb, setBreadcrumb] = useState([]);
  const [level, setLevel] = useState(1);
  const [subChildLoading, setSubChildLoading] = useState(false);
  const [subSubChildLoading, setSubSubChildLoading] = useState(false);
  const [subSubSubChildLoading, setSubSubSubChildLoading] = useState(false);

  const [showForm, setShowForm] = useState(0);


  console.log("subSubSubCatList", rootCategories);


  const handleRootClick = async (item) => {
    setSubChildLoading(true);
    setBreadcrumb(prev => {
      return [...prev, item]
    });
    setLevel(2);
    setFormData(prev => {
      return {
        ...prev,
        category_subchild_key: item?.category_subchild_key

      }
    })

    const api = `/post_ads?originatesoft_location=${formData.state_key}&category_key=${item.root_key}&category_subchild_key=${item?.category_subchild_key}`;

    try {
      const res = await callApi({
        api: api,
        method: "GET"
      })
      if (res && res?.status == 1) {
        if (res?.show_form) {
          setShowForm(res.show_form);
          setFormFields(res?.data);
          onNext();
        }
        setSubCatList(res?.data);
      }
    } catch (error) {
      console.error(error?.message || "Something went wrong");
    } finally {
      setSubChildLoading(false);
    }
  };

  const handleSubClick = async (item) => {
    setSubSubChildLoading(true);
    setBreadcrumb((prev) => [...prev, item]);
    setLevel(3);

    setFormData(prev => {
      return {
        ...prev,
        category_sub_subchild_key: item?.category_sub_subchild_key
      }
    })

    const api = `/post_ads?originatesoft_location=${formData.state_key}&category_key=${formData?.category_key}&category_subchild_key=${breadcrumb[0]?.category_subchild_key}&category_sub_subchild_key=${item?.category_sub_subchild_key}`;
    try {
      const res = await callApi({
        api: api,
        method: "GET"
      })
      if (res && res?.status == 1) {
        if (res?.show_form) {
          setShowForm(res.show_form);
          setFormFields(res?.data);
          onNext();
        }
        setSubSubCatList(res?.data);
      }
    } catch (error) {
      console.error(error?.message || "Something went wrong");
    } finally {
      setSubSubChildLoading(false);
    }
  };

  const handleSubSubClick = async (item) => {
    setSubSubSubChildLoading(true);
    setBreadcrumb((prev) => [...prev, item]);
    setFormData(prev => {
      return {
        ...prev,
        category_sub_sub_subchild_key: item?.category_sub_sub_subchild_key
      }
    })
    setLevel(4);
    const api = `/post_ads?originatesoft_location=${formData.state_key}&category_key=${formData?.category_key}&category_subchild_key=${formData?.category_subchild_key}&category_sub_subchild_key=${formData?.category_sub_subchild_key}&category_sub_sub_subchild_key=${item?.category_sub_sub_subchild_key}`;
    try {
      const res = await callApi({
        api: api,
        method: "GET",
      })
      if(res && res?.status == 1) {
        if(res?.show_form) {
          setShowForm(res.show_form);
          setFormFields(res?.data);
          onNext();
        }
        setSubSubSubCatList(res?.data);
      }
    } catch (error) {
      console.error(error?.message);
    } finally {
      setSubSubSubChildLoading(true);
    }
  };



  const handleBreadcrumbClick = (index) => {
    if (index === -1) {
      setLevel(1);
      setBreadcrumb([]);
      setSubCatList([]);
      setSubSubCatList([]);
    } else if (index === 0) {
      setLevel(2);
      setBreadcrumb(breadcrumb.slice(0, 1));
      setSubSubCatList([]);
    }
  };

  return (
    <div className="card border-0 shadow-sm postAds">
      <div className="card-body">
        <div className="text-center mb-3">
          <h4>What are you listing?</h4>
          <p className="text-muted">Select which category your ad fits into</p>
        </div>

        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a role="button" onClick={() => handleBreadcrumbClick(-1)}>
              <i className="ri-home-4-line fs-5"></i> {formData.category_name}
            </a>
          </li>
          {breadcrumb.map((b, i) => (
            <li
              key={i}
              className="breadcrumb-item"
              onClick={() => handleBreadcrumbClick(i)}
            >
              <a role="button">
                {b?.root_name || b?.sub_name || b?.subsub_name}
              </a>
            </li>
          ))}
        </ol>

        {level === 1 && (
          <SubCategoryList
            list={rootCategories}
            loading={loading}
            onSelect={handleRootClick}
          />
        )}

        {level === 2 && (
          <SubChildCategoryList
            list={subCatList}
            loading={subChildLoading}
            onSelect={handleSubClick}
          />
        )}

        {level === 3 && (
          <SubCatSubChild
            list={subSubCatList}
            loading={subSubChildLoading}
            onSelect={handleSubSubClick}
          />
        )}

      </div>
    </div>
  );
};

export default MultiSubSection;
