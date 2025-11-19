"use client";
import React from 'react'
import DealershipInfo from './DealershipInfo';
import ContactInfo from './ContactInfo';
import BusinessAddress from './BusinessAddress';
import DocumentUpload from './DocumentUpload';
import DigitalPresence from './DigitalPresence';
import style from './cardealer.module.css'
const profileData = {
  dealershipInfo: {
    formtype: "cardealer_details",
    dealership_name: "Al Noor Motors",
    registration_number: "BRN-789456",
    tax_id_number: "TAX-998877",
    business_type: "Private Limited",
    year_established: "2015",
    number_of_cars_inventory: "25",
    dealership_license_number: "DLN-34567"
  },
  contactInfo: {
    formtype: "cardealer_contact_details",
    contact_person_name: "Rahul Sharma",
    designation: "Sales Manager",
    phone_no: "9876543210",
    alternate_phone: "9123456789",
    email: "rahul.sharma@example.com",
    whatsapp_no: "9876543210",
  },
  businessAddress: {
    formtype: "cardealer_business_details",
    street: "",
    country: "",
    state: "",
    city: "",
    zip: "",
    locality: "",
    lat: "",
    lng: "",
    countryOptions: [
      { value: "", label: "Select Country" },
      { value: "IN", label: "India" },
      { value: "RW", label: "Rwanda" },
      { value: "CH", label: "Switzerland" },
      { value: "SY", label: "Syria" },
      { value: "ARE", label: "UAE" },
      { value: "US", label: "USA" },
    ],
    stateOptions: [
      { value: "", label: "Select State" },
    ],
  },
  documents: [
      {
        id: "1762954115064",
        docType: "dealer_license",
        file: {
          file_name: "276b827b754daea0f096ceb9ce659e6a.jpg",
          org_file_name: "17563758603348300974841606859614.jpg",
          file_ext: "jpg",
          file_url: "https://beta.dbizle.com/userupload/agent-veri-doc/276b827b754daea0f096ceb9ce659e6a.jpg",
          upload_time: "2025-08-28T10:11:21.683Z",
          doc_type: "dealer_license",
        },
      },
    ],
  digitalPresence: {
    formtype: "cardealer_digital_details",
    website_url: "https://www.example.com",
    social_links: "https://www.facebook.com/example, https://www.twitter.com/example",
    reviews_link: "https://www.google.com/maps/reviews/example",
    errors: {
      website_url: "",
      social_links: "",
      reviews_link: ""
    }
  }
}

const CarDealerProfileContainer = () => {
  return (
    <>
      <DealershipInfo profileData={profileData} style={style} />
      <ContactInfo profileData={profileData} style={style}/>
      <BusinessAddress profileData={profileData} style={style}/>
      <DocumentUpload profileData={profileData} style={style}/>
      <DigitalPresence profileData={profileData} style={style} />
    </>
  )
}

export default CarDealerProfileContainer;
