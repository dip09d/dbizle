"use client";
import CareerEmployment from "../../jobs/job-seaker-profile/CareerEmployment";
import Skills from "../../jobs/job-seaker-profile/Skills";
import Education from "../../jobs/job-seaker-profile/Education";
import Certificate from "../../jobs/job-seaker-profile/Certificate";
import Resume from "../../jobs/job-seaker-profile/Resume";
import WorkExperience from "../../jobs/job-seaker-profile/WorkExperience";
import { useState } from "react";


const basicInfo = {
  avatar:
    "https://beta.dbizle.com/userupload/member_logo/0a5fdfbdf22f5715ff090bfad29f9ef0.png",
  name: "Asharam",
  dob: "27th Mar 1990",
  nationality: "Rwanda",
  gender: "Male",
  hide_photo: 1
};

const careerData = {
  employmentStatus: "Employed",
  location: "UAE",
  position: "Account Manager",
  company: "Originatesoft",
  industry: "IT",
  experienceYears: "2",
  currentSalary: "0-2999",
  expectedSalary: "0-2999",
  commitment: "Temporary",
  noticePeriod: "1 Week",
  visaStatus: "Business",
};

const skillsData = {
  skills: ["Java", "Python", "PHP"],
};

const educationData = {
  title: "Education",
  editInfo: {
    editBtn: "education_info",
    target: "#education_info_wrapper",
    editUrl: "https://beta.dbizle.com/settings/education_info?page=form",
  },
  table: {
    headers: [
      "Country",
      "University/College Name",
      "Degree",
      "Start Year",
      "End Year",
    ],
    rows: [
      {
        country: "UAE",
        university: "University of Delhi",
        degree: "Graduate",
        startYear: "2000",
        endYear: "2002",
      },
    ],
  },
};

const certificateData = {
  title: "Certificate",
  editInfo: {
    editBtn: "certificate_info",
    target: "#certificate_info_wrapper",
    editUrl: "https://beta.dbizle.com/settings/certificate_info?page=form",
  },
  table: {
    headers: [
      "Name",
      "Issuing Authority",
      "Start Date",
      "End Date",
      "Certificate",
    ],
    rows: [
      {
        name: "Data science",
        authority: "Authority1",
        startDate: "1st Jan 2003",
        endDate: "16th Jun 2004",
        file: {
          type: "pdf",
          url: "https://beta.dbizle.com/userupload/agent-veri-doc/4ad491afdcea3ad778f8f908cbb45032.pdf",
          icon: "icon-feather-file-text",
          target: "_blank",
        },
      },
      {
        name: "Data analytics",
        authority: "Authority2",
        startDate: "12th Jan 2025",
        endDate: "13th Apr 2025",
        file: {
          type: "image",
          url: "https://beta.dbizle.com/userupload/agent-veri-doc/78fafd717717ba124fec8f8096c98bc6.png",
          icon: "icon-feather-download-cloud",
          download: true,
        },
      },
    ],
  },
};

const resumeData = {
  title: "Resume",
  editInfo: {
    editBtn: "resume_info",
    target: "#resume_info_wrapper",
    editUrl: "https://beta.dbizle.com/settings/user_resume?page=form",
  },
  cv: {
    fileName: "sample.pdf",
    fileUrl: "https://beta.dbizle.com/userupload/resume/dc77f31347fa07322832d4a7ff543ad5.pdf",
    fileIcon: "https://beta.dbizle.com/themes/default/assets/images/doc.png",
    fileAlt: "CV",
    target: "_blank",
    height: 48,
    width: 35,
  },
  summary: "something went wrong",
};

const workExperienceData = {
  title: "Work Experience",
  editInfo: {
    editBtn: "industry_info",
    target: "#industry_info_wrapper",
    editUrl: "https://beta.dbizle.com/settings/industry_info?page=form",
  },
  table: {
    headers: [
      "Experience",
      "Company Name",
      "Key Responsibility",
      "Achievements",
      "Start Date",
      "End Date",
      "Location",
    ],
    rows: [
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
    ],
  },
};





export default function BasicInfo() {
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
      <BasicInfo profileData={profileData} />

      <CareerEmployment profileData={profileData} />

      <Skills profileData={profileData} />

      <Education profileData={profileData} />

      <Certificate profileData={profileData} />

      <Resume profileData={profileData} />

      <WorkExperience profileData={profileData} />

    </>
  );
}