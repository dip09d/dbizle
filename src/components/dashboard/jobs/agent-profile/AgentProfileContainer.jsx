"use client";
import React from 'react'
import PersonalDetails from './PersonalDetails';
import BusinessDetails from './BusinessDetails';
import ProfetionalDetails from './ProfetionalDetails';
import VerificationDetails from './VerificationDetails';
import style from './agent.module.css';
const profileData = {
    personalDetails: {
        brokerName: 'Asharam',
        brokerEmail: 'ashish@gmail.com',
        brokerPhone: '2147483647',
        brokerAlternativePhone: '2147483647',
        dateOfBirth: '27/06/1990',
        gender: "M"
    },
    businessDetails: {
        agencyName: 'Al Noor Real Estate',
        licenseNumber: 'RE-458219',
        country: 'UAE',
        state: 'Dubai',
        city: 'Dubai',
        experience: '1',
        website_url: 'https://www.alnoorrealestate.ae',
        taxId: 'TXUAE-789456',
        office_street: 'Office 302, Al Shams Tower, Sheikh Zayed Road',
        office_country: "UAE",
        office_state: "Dubai",
        office_city: "Dubai",
        office_zip: "0"
    },
    profetionalDetails: {
        specialization: 'Residential, Land & Plots',
        prof_country: 'UAE',
        prof_state: 'Dubai',
        prof_city: 'Dubai',
        prof_zip: '00000',
        languages: 'English, Bengali, Arabic',
    },
    verificationDetails: {
        title: "Verification Details",
        fields: [
            {
                label: "Government Issued ID",
                fileName: "sample.pdf",
                fileUrl:
                    "https://beta.dbizle.com/userupload/agent-veri-doc/b80e4cf7544867be959c282d3be50f00.pdf",
            },
        ],
    }
}

const AgentProfileContainer = () => {
    return (
        <>
            <PersonalDetails profileData={profileData} style={style} />
            <BusinessDetails profileData={profileData} style={style} />
            <ProfetionalDetails profileData={profileData} style={style} />
            <VerificationDetails profileData={profileData} style={style} />
        </>
    )
}

export default AgentProfileContainer
