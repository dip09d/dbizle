"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import style from './sidebar.module.css'
export default function Sidebar({ isJobCompany, isCandidate }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState("");

  const toggleMenu = (menuName) => {
    setOpenMenu(openMenu === menuName ? "" : menuName);
  };

  const links = {
    dashboard: "/dashboard",
    companyProfile: "/jobs/company-profile",
    companyJobs: "/jobs/joblist",
    allApplications: "/dashboard/all-applications",
    jobSeekerProfile: "/jobs/job-seeker-profile",
    appliedJobs: "/dashboard/applied-jobs",
    enquiries: "/dashboard/enquiry",
    messages: "/messages",
    favorites: "/dashboard/favorites",
    savedSearch: "/dashboard/saved-search",
    myAds: "/dashboard/my-ads",
    postAd: "/post-ads",
    accountInfo: "/settings/contact_info",
    passwordSecurity: "/settings/password",
    logout: "/logout",
    realEstateProfile: "/jobs/agent-profile",
    carDealerProfile: "/jobs/car-dealer-profile",
  };

  const isActive = (path) => {
    const parts = pathname.split("/").filter(Boolean);

    const withoutLocale = "/" + parts.slice(1).join("/");

    return withoutLocale === path ? "active" : "";
  };

  const isSubmenuActive = (paths) => paths.some((p) => pathname === p);

  useEffect(() => {
    if (
      [links.companyProfile, links.companyJobs, links.allApplications].includes(
        pathname
      )
    ) {
      setOpenMenu("recruiter");
    } else if (
      [links.jobSeekerProfile, links.appliedJobs].includes(pathname)
    ) {
      setOpenMenu("seeker");
    } else if ([links.myAds, links.postAd].includes(pathname)) {
      setOpenMenu("advertisement");
    } else if (
      [
        links.jobSeekerProfile,
        links.realEstateProfile,
        links.carDealerProfile,
        links.companyProfile,
      ].includes(pathname)
    ) {
      setOpenMenu("profile");
    } else if ([links.accountInfo, links.passwordSecurity].includes(pathname)) {
      setOpenMenu("settings");
    } else {
      setOpenMenu("");
    }
  }, [pathname]);

  return (
    <aside className="col-xl-3 col-lg-4 col-12">
      <div className={style.dashboard_sidebar}>
        <div className="dashboard-sidebar-inner p-0">
          <div className="dashboard-nav-container">
            <div className="dashboard-nav">
              <div className="dashboard-nav-inner">

                <ul>
                  <li className={isActive(links.dashboard)}>
                    <Link href={links.dashboard}>
                      <i className="bi bi-speedometer2"></i> Dashboard
                    </Link>
                  </li>
                </ul>

                {!isJobCompany && (
                  <ul>
                    <li
                      className={`${isSubmenuActive([
                        links.companyProfile,
                        links.companyJobs,
                        links.allApplications,
                      ])
                        ? "active-submenu"
                        : ""
                        } ${openMenu === "recruiter" ? "active-submenu" : ""}`}
                    >
                      <a href="#" onClick={() => toggleMenu("recruiter")}>
                        <i className="bi bi-briefcase"></i> Job Recruiter
                      </a>
                      <ul
                        style={{
                          display: openMenu === "recruiter" ? "block" : "none",
                        }}
                      >
                        <li className={isActive(links.companyProfile)}>
                          <Link href={links.companyProfile}>Company Profile</Link>
                        </li>
                        <li className={isActive(links.companyJobs)}>
                          <Link href={links.companyJobs}>My Jobs</Link>
                        </li>
                        <li className={isActive(links.allApplications)}>
                          <Link href={links.allApplications}>All Applications</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                )}

                {!isCandidate && (
                  <ul>
                    <li
                      className={`${isSubmenuActive([
                        links.jobSeekerProfile,
                        links.appliedJobs,
                      ])
                        ? "active-submenu"
                        : ""
                        } ${openMenu === "seeker" ? "active-submenu" : ""}`}
                    >
                      <a href="#" onClick={() => toggleMenu("seeker")}>
                        <i className="bi bi-person-workspace"></i> Job Seeker
                      </a>
                      <ul
                        style={{
                          display: openMenu === "seeker" ? "block" : "none",
                        }}
                      >
                        <li className={isActive(links.jobSeekerProfile)}>
                          <Link href={links.jobSeekerProfile}>Job Profile</Link>
                        </li>
                        <li className={isActive(links.appliedJobs)}>
                          <Link href={links.appliedJobs}>My Applications</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                )}

                <ul>
                  <li className={isActive(links.enquiries)}>
                    <Link href={links.enquiries}>
                      <i className="bi bi-question-circle"></i> Enquiries
                    </Link>
                  </li>
                  <li className={isActive(links.messages)}>
                    <Link href={links.messages}>
                      <i className="bi bi-chat-dots"></i> Messages
                    </Link>
                  </li>
                  <li className={isActive(links.favorites)}>
                    <Link href={links.favorites}>
                      <i className="bi bi-heart"></i> My Favourite
                    </Link>
                  </li>
                  <li className={isActive(links.savedSearch)}>
                    <Link href={links.savedSearch}>
                      <i className="bi bi-save"></i> Saved Search
                    </Link>
                  </li>
                </ul>

                <ul>
                  <li
                    className={`${isSubmenuActive([links.myAds, links.postAd])
                      ? "active-submenu"
                      : ""
                      } ${openMenu === "advertisement" ? "active-submenu" : ""}`}
                  >
                    <a href="#" onClick={() => toggleMenu("advertisement")}>
                      <i className="bi bi-megaphone"></i> Advertisement
                    </a>
                    <ul
                      style={{
                        display: openMenu === "advertisement" ? "block" : "none",
                      }}
                    >
                      <li className={isActive(links.myAds)}>
                        <Link href={links.myAds}>My Advertisement</Link>
                      </li>
                      <li className={isActive(links.postAd)}>
                        <Link href={links.postAd}>Post Advertisement</Link>
                      </li>
                    </ul>
                  </li>
                </ul>

                <ul>
                  <li
                    className={`${isSubmenuActive([
                      links.jobSeekerProfile,
                      links.realEstateProfile,
                      links.carDealerProfile,
                      links.companyProfile,
                    ])
                      ? "active-submenu"
                      : ""
                      } ${openMenu === "profile" ? "active-submenu" : ""}`}
                  >
                    <a href="#" onClick={() => toggleMenu("profile")}>
                      <i className="bi bi-person-circle"></i> My Profile
                    </a>
                    <ul
                      style={{
                        display: openMenu === "profile" ? "block" : "none",
                      }}
                    >
                      <li className={isActive(links.jobSeekerProfile)}>
                        <Link href={links.jobSeekerProfile}>Job Seeker Profile</Link>
                      </li>
                      <li className={isActive(links.realEstateProfile)}>
                        <Link href={links.realEstateProfile}>Real Estate Profile</Link>
                      </li>
                      <li className={isActive(links.carDealerProfile)}>
                        <Link href={links.carDealerProfile}>Car Dealer Profile</Link>
                      </li>
                      <li className={isActive(links.companyProfile)}>
                        <Link href={links.companyProfile}>My Company</Link>
                      </li>
                    </ul>
                  </li>
                </ul>

                <ul>
                  <li
                    className={`${isSubmenuActive([
                      links.accountInfo,
                      links.passwordSecurity,
                    ])
                      ? "active-submenu"
                      : ""
                      } ${openMenu === "settings" ? "active-submenu" : ""}`}
                  >
                    <a href="#" onClick={() => toggleMenu("settings")}>
                      <i className="bi bi-gear"></i> Settings
                    </a>
                    <ul
                      style={{
                        display: openMenu === "settings" ? "block" : "none",
                      }}
                    >
                      <li className={isActive(links.accountInfo)}>
                        <Link href={links.accountInfo}>Profile Settings</Link>
                      </li>
                      <li className={isActive(links.passwordSecurity)}>
                        <Link href={links.passwordSecurity}>Security Settings</Link>
                      </li>
                    </ul>
                  </li>

                  <li>
                    <Link href={links.logout}>
                      <i className="bi bi-box-arrow-right"></i> Logout
                    </Link>
                  </li>
                </ul>

              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
