"use client"
import React, { use } from 'react'
import { purifyHTML } from '@/utils/purifyHtml';
const Description = ({desc}) => {
    return (
        <div className="card mb-3">
            <div className="card-header">
                <h4>Description</h4>
            </div>
            <div className="card-body">
                <div className="sidebar-widget">
                    <p>
                        {purifyHTML(desc?.projectData?.project_additional?.project_description)}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Description