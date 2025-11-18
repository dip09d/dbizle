"use client";
import useForm from '@/hoocks/useForm';
import useToggle from '@/hoocks/useToggle';
import { callApi } from '@/utils/callApi';
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { buildAdsListUrl } from '@/utils/buildAdsListUrl';
import { extractCategoryDataUrl } from '@/utils/extractCategoryDataUrl';
import MoreFilterSection from './MoreFilterSection';
import Link from 'next/link';

const SearchFilter = () => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { value: toggleValue, setValue: setToggleValue, toggle } = useToggle({ locationDp: false, categoryDp: false, priceDp: false });
	const [filterPreset, setFilterPreset] = useState({});
	const { formData: filterData, setFormData: setFilterData, resetForm, } = useForm({});
	const [customErrors, setCustomErrors] = useState({});
	const [categoryLoading, setCategoryLoading] = useState(false);

	const getFilterPreset = async () => {
		setCategoryLoading(true);
		const categoryObject = extractCategoryDataUrl(pathname);
		const params = new URLSearchParams(searchParams);
		Object.keys(categoryObject).forEach((key) => {
			if (key.endsWith("_id") && categoryObject[key]) {
				params.set(key, categoryObject[key]);
			}
		});


		try {
			const res = await callApi({
				api: `/filer_list_page_preset?${params.toString()}`,
				method: "GET",
				is_app_url: true
			})
			if (res && res?.status == 1) {
				setFilterPreset(res?.data);
			}
		} catch (error) {
			console.error(error?.message || "Something went wrong");
		} finally {
			setCategoryLoading(false);
		}
	}

	useEffect(() => {
		if (typeof window != "undefined" && pathname) {
			getFilterPreset();
		}
	}, [pathname]);

	useEffect(() => {
		if (typeof window != "undefined") {
			const queryString = window.location.search;
			const urlParams = new URLSearchParams(queryString);
			const paramsObj = {};

			for (const [key, value] of urlParams.entries()) {
				paramsObj[key] = value;
			}
			const categoryObject = extractCategoryDataUrl(pathname);

			setFilterData({
				...paramsObj,
				...categoryObject
			})


		}
	}, [pathname])

	console.log("filter data", filterData);

	const handleCheckBoxChange = (key, e) => {
		const isChecked = e.target.checked;

		setFilterData(prev => {
			return {
				...prev,
				[key]: isChecked ? e?.target?.value : "",
			}
		})
	}

	const handleDoneClick = (key) => {
		const query = searchParams.toString();

		let stateSlug;
		let categorySlug;

		if (key == "location") {
			const state = filterPreset?.state_list?.find((s) => s?.state_id == filterData?.state_id);
			if (!state) return;

			stateSlug = `${state?.state_key}-sl-${state?.state_id}`;

			const categoryObject = extractCategoryDataUrl(pathname);

			const slugs = [];
			if (stateSlug) slugs.push(stateSlug); // ✅ add location first
			if (categoryObject.category_id)
				slugs.push(`${categoryObject.category_key}-c-${categoryObject.category_id}`);
			if (categoryObject.sub_category_id)
				slugs.push(`${categoryObject.sub_category_key}-sc-${categoryObject.sub_category_id}`);
			if (categoryObject.sub_sub_category_id)
				slugs.push(`${categoryObject.sub_sub_category_key}-sc3-${categoryObject.sub_sub_category_id}`);
			if (categoryObject.sub_sub_sub_category_id)
				slugs.push(`${categoryObject.sub_sub_sub_category_key}-sc4-${categoryObject.sub_sub_sub_category_id}`);

			const url = `/ads-list/${slugs.join("/")}${query ? `?${query}` : ""}`;
			router.push(url);


		} else if (key == "category" || key === "sub_category" || key === "sub_sub_category" || key === "sub_sub_sub_category") {
			const query = searchParams.toString();
			const categoryObject = extractCategoryDataUrl(pathname);
			if (key === "category" && filterData?.category_id) {
				categoryObject.category_id = filterData.category_id;
				const selected = filterPreset?.all_category?.find(c => c.category_id == filterData.category_id);
				if (selected) categoryObject.category_key = selected.category_key;
			}
			if (key === "sub_category" && filterData?.sub_category_id) {
				categoryObject.sub_category_id = filterData.sub_category_id;
				const selected = filterPreset?.all_sub_category?.find(c => c.category_subchild_id == filterData.sub_category_id);
				if (selected) categoryObject.sub_category_key = selected.category_subchild_key;
			}
			if (key === "sub_sub_category" && filterData?.sub_sub_category_id) {
				categoryObject.sub_sub_category_id = filterData.sub_sub_category_id;
				const selected = filterPreset?.all_sub_sub_category?.find(c => c.category_sub_subchild_id == filterData.sub_sub_category_id);
				if (selected) categoryObject.sub_sub_category_key = selected.category_sub_subchild_key;
				;
			}
			if (key === "sub_sub_sub_category" && filterData?.sub_sub_sub_category_id) {
				categoryObject.sub_sub_sub_category_id = filterData.sub_sub_sub_category_id;
				const selected = filterPreset?.all_sub_sub_sub_category?.find(c => c.category_sub_sub_subchild_id == filterData.sub_sub_sub_category_id);
				if (selected) categoryObject.sub_sub_sub_category_key = selected.category_sub_sub_subchild_key;
			}

			const slugs = [];
			if (categoryObject.category_id) slugs.push(`${categoryObject.category_key}-c-${categoryObject.category_id}`);
			if (categoryObject.sub_category_id) slugs.push(`${categoryObject.sub_category_key}-sc-${categoryObject.sub_category_id}`);
			if (categoryObject.sub_sub_category_id) slugs.push(`${categoryObject.sub_sub_category_key}-sc3-${categoryObject.sub_sub_category_id}`);
			if (categoryObject.sub_sub_sub_category_id) slugs.push(`${categoryObject.sub_sub_sub_category_key}-sc4-${categoryObject.sub_sub_sub_category_id}`);

			const url = buildAdsListUrl({ slugs, query });
			router.push(url);

		} else if (key == "price") {
			const params = new URLSearchParams(searchParams);
			params.set("min", filterData?.price_min);
			params.set("max", filterData?.price_max);
			router.push(`?${params}`);
		} else if (key == "more_filters") {
			const params = new URLSearchParams(searchParams);
			Object?.keys(filterData)?.forEach((key, i) => {
				params.set(key, filterData[key]);
			})
			router.push(`?${params}`);
		}
	}

	const handleMinMaxChange = (key, value) => {
		const updatedData = { ...filterData, [key]: value };
		const baseKey = key.split("_")[0];

		const minValue = parseFloat(updatedData[`${baseKey}_min`]);
		const maxValue = parseFloat(updatedData[`${baseKey}_max`]);


		if (!isNaN(minValue) && !isNaN(maxValue) && maxValue < minValue) {
			setCustomErrors(prev => {
				return {
					...prev,
					[baseKey]: `Max ${baseKey} can not be less than min.`
				}
			})
		} else {
			setCustomErrors(prev => {
				return {
					...prev,
					[baseKey]: ""
				}
			})
		}
		setFilterData(updatedData);
	}

	const handleKeyWordSearch = (e) => {
		const { name, value } = e.target || {};

		if (e.key === "Enter") {
			const params = new URLSearchParams(searchParams);
			params.set("term", filterData?.[name]);
			router.push(`?${params}`);

		} else {
			setFilterData(prev => ({
				...prev,
				[name]: value
			}));
		}
	};



	const activeCategoryKey = filterPreset?.all_sub_sub_sub_category?.length
		? "sub_sub_sub_category"
		: filterPreset?.all_sub_sub_category?.length
			? "sub_sub_category"
			: filterPreset?.all_sub_category?.length
				? "sub_category"
				: "category";

	const showCategoryField = filterPreset?.all_sub_sub_sub_category?.length || filterPreset?.all_sub_sub_category?.length || filterPreset?.all_sub_category?.length || filterPreset?.all_category?.length;
	const selectedLocation = filterData?.state_key
		? filterData.state_key.charAt(0).toUpperCase() + filterData.state_key.slice(1)
		: "All Cities";


	return (
		<div id="sticky-wrapper" className="sticky-wrapper">
			<div className="filterTop filter-container">
				<div className="container-lg">
					<div className="filter-header d-lg-none">
						<h3>Filters</h3>
						<i className="icon-feather-x fs-4"></i>
					</div>

					<form id="filter_form" name="filter_form" className="ng-untouched ng-pristine ng-valid">
						<div className="row gx-0 -mb-3">

							<article className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
								<div className="search-box select-dropdown d-grid mb-3">
									<h6>Cities</h6>
									<div className="dropdown d-grid">
										<a
											id="selected_state_id"
											data-bs-auto-close="outside"
											role="button"
											data-bs-toggle="dropdown"
											aria-expanded="false"
											className="btn btn-form-control dropdown-toggle"
											onClick={() => toggle("locationDp")}
										>
											{selectedLocation}
										</a>
										<div id="state_id_dropdown" className={`dropdown-menu ${toggleValue?.locationDp ? 'show' : ''}`}>
											<div className="scrollY p-3">
												<div role="group" className="btn-group btn-group-light hide-tick d-flex flex-wrap gap-2">
													{filterPreset?.state_list?.map((state, i) => {
														return (
															<React.Fragment key={i}>
																<input type="radio" name="state_id" id={`state_${state?.state_id}`} checked={filterData?.state_id == state?.state_id} value={state?.state_id} className="btn-check" onChange={(e) => handleCheckBoxChange('state_id', e)} />
																<label className="btn btn-outline-light btn-sm rounded-pill" htmlFor={`state_${state?.state_id}`}>{state?.state_name}</label>
															</React.Fragment>
														)
													})}
												</div>
											</div>
											<div className="d-flex justify-content-between p-3">
												<button type="button" className="btn btn-outline-secondary btn-sm">Reset</button>
												<button type="button" className="btn btn-primary btn-sm" onClick={() => handleDoneClick("location")}>Done</button>
											</div>
										</div>
									</div>
								</div>
							</article>

							<article className="col-xl col-lg-3 col-md-4 col-sm-6">
								<div className="search-box select-dropdown d-grid mb-3">
									<h6>Keyword</h6>
									<div className="input-with-icon">
										<input
											type="text"
											id="term"
											placeholder="Search by keyword"
											name="term"
											className="btn-form-control fs-6"
											value={filterData?.term}
											onChange={handleKeyWordSearch}
										/>
									</div>
								</div>
							</article>
							{/* {!categoryLoading && showCategoryField && ( */}
							<article className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
								<div className="search-box select-dropdown d-grid mb-3">
									<h6>Category</h6>
									<div className="dropdown d-grid">
										<a
											id="selected_category_id"
											role="button"
											data-bs-auto-close="outside"
											data-bs-toggle="dropdown"
											aria-expanded="false"
											className="btn btn-form-control dropdown-toggle"
											onClick={() => toggle("categoryDp")}
										>
											Select Category
										</a>
										<div id="category_id_dropdown" className={`dropdown-menu ${toggleValue?.categoryDp ? 'show' : ''}`}>
											<div className="scrollY p-3">
												<div role="group" className="btn-group btn-group-light hide-tick d-flex flex-wrap gap-2">
													{filterPreset?.all_category?.length > 0 && filterPreset?.all_category?.map((cat, i) => {
														return (
															<React.Fragment key={i}>
																<input type="radio" name="category_id" id={`category_${i}`} className="btn-check" value={cat?.category_id} onChange={(e) => handleCheckBoxChange("category_id", e)} />
																<label className="btn btn-outline-light btn-sm rounded-pill" htmlFor={`category_${i}`}>{cat?.category_name}</label>
															</React.Fragment>
														)
													})}
													{filterPreset?.all_sub_category?.length > 0 && filterPreset?.all_sub_category?.map((cat, i) => {
														return (
															<React.Fragment key={i}>
																<input type="radio" name="sub_category_id" id={`sub_category_${i}`} className="btn-check" value={cat?.category_subchild_id} checked={filterData?.sub_category_id == cat?.category_subchild_id} onChange={(e) => handleCheckBoxChange("sub_category_id", e)} />
																<label className="btn btn-outline-light btn-sm rounded-pill" htmlFor={`sub_category_${i}`}>{cat?.category_subchild_name}</label>
															</React.Fragment>
														)
													})}
													{filterPreset?.all_sub_sub_category?.length > 0 && filterPreset?.all_sub_sub_category?.map((cat, i) => {
														return (
															<React.Fragment key={i}>
																<input type="radio" name="sub_sub_category_id" id={`sub_sub_category_${i}`} className="btn-check" value={cat?.category_sub_subchild_id} checked={filterData?.sub_sub_category_id == cat?.category_sub_subchild_id} onChange={(e) => handleCheckBoxChange("sub_sub_category_id", e)} />
																<label className="btn btn-outline-light btn-sm rounded-pill" htmlFor={`sub_sub_category_${i}`}>{cat?.category_sub_subchild_name}</label>
															</React.Fragment>
														)
													})}
													{filterPreset?.all_sub_sub_sub_category?.length > 0 && filterPreset?.all_sub_sub_sub_category?.map((cat, i) => {
														return (
															<React.Fragment key={i}>
																<input type="radio" name="sub_sub_sub_category_id" id={`sub_sub_sub_category_${i}`} className="btn-check" value={cat?.category_sub_sub_subchild_id} checked={filterData?.sub_sub_sub_category_id == cat?.category_sub_sub_subchild_id} onChange={(e) => handleCheckBoxChange("sub_sub_sub_category_id", e)} />
																<label className="btn btn-outline-light btn-sm rounded-pill" htmlFor={`sub_sub_sub_category_${i}`}>{cat?.category_sub_sub_subchild_name}</label>
															</React.Fragment>
														)
													})}
												</div>
											</div>
											<div className="d-flex justify-content-between p-3">
												<button type="button" className="btn btn-outline-secondary btn-sm">Reset</button>
												<button type="button" className="btn btn-primary btn-sm" onClick={(e) => handleDoneClick(activeCategoryKey, e)}>Done</button>
											</div>
										</div>
									</div>
								</div>
							</article>
							{/* // )} */}

							<article className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
								<div className="search-box select-dropdown d-grid mb-3">
									<h6>Price</h6>
									<div className="dropdown">
										<a
											role="button"
											data-bs-toggle="dropdown"
											aria-expanded="false"
											className="btn btn-form-control dropdown-toggle"
											onClick={() => toggle("priceDp")}
										>
											Price
										</a>
										<div id="price_dropdown" className={`dropdown-menu ${toggleValue?.priceDp}`}>
											<div className="scrollY p-3">
												<div className="input-group with-space">
													<input type="number" id="min" placeholder="min" name="min" className="form-control" value={filterData?.price_min ?? ""} onChange={(e) => handleMinMaxChange("price_min", e.target.value)} />
													<span>&nbsp;</span>
													<input type="number" id="max" placeholder="max" name="max" className="form-control" value={filterData?.price_max ?? ""} onChange={(e) => handleMinMaxChange("price_max", e.target.value)} />
												</div>
												{customErrors?.price && (
													<small className='text-danger mt-2 d-block'>
														{customErrors.price}
													</small>
												)}
											</div>
											<div className="d-flex justify-content-between p-3">
												<button type="button" className="btn btn-outline-secondary btn-sm">Reset</button>
												<button type="button" className="btn btn-primary btn-sm" onClick={() => handleDoneClick("price")}>Done</button>
											</div>
										</div>
									</div>
								</div>
							</article>
							{filterPreset && filterPreset?.component?.length > 0 && (
								<MoreFilterSection
									filterPreset={filterPreset}
									handleDoneClick={handleDoneClick}
									filterData={filterData}
									setFilterData={setFilterData}
									handleKeyWordSearch={handleKeyWordSearch}

								/>
							)}

						</div>
					</form>

					<p className="small text-end">
						<Link href={`/ads-list`} className="btn btn-link btn-sm p-0">Reset Filter</Link>
					</p>
				</div>
			</div>
		</div>
	)
}

export default SearchFilter;
