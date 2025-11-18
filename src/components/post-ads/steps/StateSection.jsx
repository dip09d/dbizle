
"use client";
import SearchSelect from '@/components/reusable/SearchSelect'
import useFetch from '@/hoocks/useFetch';
import React from 'react'

const StateSection = ({ onNext, formData, setFormData }) => {
    const { data } = useFetch({ api: `/get_all_location`});
    const list = data?.map((loc, i) => ({ ...loc, item_id: loc.state_id, item_key: loc.state_key, item_name: loc.state_name, }))

    const onSelectDone = (item) => {
        setFormData(prev => {
            return {
                ...prev,
                state_id: item?.item_id,
                state_name: item?.item_name,
                state_key : item?.item_key
            }
        })
    }

    const handleSelectClick = () => {
        onNext();
    }
    return (
        <div className="card border-0 shadow-sm postAds">
            <div className="card-body">
                <div className="text-center">
                    <h4>Where should we place your ad?</h4>
                </div>

                <form id="post_form_location" name="post_form_location">
                    <div className="sidebar-widget">
                        <h6>State</h6>
                        <SearchSelect list={list} onSelectDone={onSelectDone} />
                    </div>

                    <span className="error rerror" id="locationError"></span>

                    <div className="d-grid">
                        <button className="btn btn-primary nextbtnproject" disabled={!formData?.state_id} onClick={handleSelectClick}>Select</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default StateSection