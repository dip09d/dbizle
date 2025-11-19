"use client";
import { useState } from "react";
import CareerEmployment from "./CareerEmployment";
import BasicInfo from "./BasicInfo";
import Skills from "./Skills";
import Education from "./Education";
import Certificate from "./Certificate";
import Resume from "./Resume";
import WorkExperience from "./WorkExperience";
import style from './jobseaker.module.css'


const basicInfo = {
  avatar:
    "https://beta.dbizle.com/userupload/member_logo/0a5fdfbdf22f5715ff090bfad29f9ef0.png",
  name: "Asharam",
  dob: "1990-03-27",
  nationality: "RW",
  gender: "M",
};

const careerData = {
  member_employment_stat: "Employed",
  member_current_location: "UAE",
  member_current_position: "Account Manager",
  member_current_company: "Originatesoft",
  member_industry: "IT",
  member_yrs_of_exp: "2",
  member_current_salary: "0-2999",
  member_salary_expectation: "0-2999",
  member_commitment: "Temporary",
  member_notice_period: "1 Week",
  member_visa_status: "Business",
};

const skillsData = {
  skills: ["Java", "Python", "PHP"],
};

const educationData = [
  {
    country: "UAE",
    university: "University of Delhi",
    degree: "Graduate",
    startYear: "2000",
    endYear: "2002",
  },
];

const certificateData = [
  {
    id: 1,
    name: "Data Science",
    authority: "Authority1",
    startDate: "2023-01-01",
    endDate: "2023-06-30",
    file: "4ad491afdcea3ad778f8f908cbb45032.pdf",
    fileUrl: "https://beta.dbizle.com/userupload/agent-veri-doc/4ad491afdcea3ad778f8f908cbb45032.pdf",
  },
  {
    id: 2,
    name: "Data Analytics",
    authority: "Authority2",
    startDate: "2024-01-01",
    endDate: "2024-06-30",
    file: "78fafd717717ba124fec8f8096c98bc6.png",
    fileUrl: "https://beta.dbizle.com/userupload/agent-veri-doc/78fafd717717ba124fec8f8096c98bc6.png",
  },
];

const resumeData = {
  fileName: "sample.pdf",
  fileUrl: "https://beta.dbizle.com/userupload/resume/dc77f31347fa07322832d4a7ff543ad5.pdf",
  fileIcon: "https://beta.dbizle.com/themes/default/assets/images/doc.png",
  fileAlt: "CV",
  target: "_blank",
  height: 48,
  width: 35,
};

const workExperienceData = [
      {
        experience: "Hospitality & Restaurants",
        experienceYears: "1-2 Years",
        company: "company1",
        responsibility: "developp",
        achievements: "dead line",
        startDate: "1st Aug 2025",
        endDate: "4th Aug 2025",
        location: ["UAE", "Abu Dhabi", "city1"],
      },
      {
        experience: "Import & Export",
        experienceYears: "5-10 Years",
        company: "company2",
        responsibility: "develop",
        achievements: "dead line",
        startDate: "7th Aug 2025",
        endDate: "10th Aug 2025",
        location: ["UAE", "Al Ain", "city2"],
      },
    ]





export default function ProfileContainer() {
  const [profileData, setProfileData] = useState({
    basic: basicInfo,
    career_employment: careerData,
    skills: skillsData,
    education: educationData,
    certificate: certificateData,
    resume: resumeData,
    work: workExperienceData

  })

  return (
    <>
      <BasicInfo profileData={profileData} style={style}/>

      <CareerEmployment profileData={profileData} style={style}/>

      <Skills profileData={profileData} style={style}/>

      <Education profileData={profileData} style={style}/>

      <Certificate profileData={profileData} style={style}/>

      <Resume profileData={profileData} style={style}/>

      <WorkExperience profileData={profileData} style={style}/>

    </>
  );
}