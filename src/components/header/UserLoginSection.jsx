"use client";
import React, { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image';
import LanguageSwitcher from './LanguageSwitcher';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import useToggle from '@/hoocks/useToggle';

const UserLoginSection = ({ isLoginLayout, data: user }) => {
  const router = useRouter();
  const userMenuRef = useRef(null);
  const { value: toggleValue, setValue, toggle } = useToggle({ userMenu: false, profileMenu: false});

  React.useEffect(() => {
  function handleClickOutside(event) {
    if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
      setValue(prev => ({
        ...prev,
        userMenu: false,
        profileMenu: false
      }));
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [setValue]);


  const handleLogout = () => {
    Cookies.remove("authToken");
    router.push("/");
  }


  return (
    <div className="right-side">
      {!isLoginLayout && (
        <>
          <div className="header-widget hide-on-mobile">
            <div className="dropdown log-in-button">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                All Cities (UAE)
              </a>
              <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/abu-dhabi/true"
                >
                  Abu Dhabi
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/dubai/true"
                >
                  Dubai
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/al-ain/true"
                >
                  Al Ain
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/ajman/true"
                >
                  Ajman
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/fujairah/true"
                >
                  Fujairah
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/ras-al-khaimah/true"
                >
                  Ras Al Khaimah
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/sharjah/true"
                >
                  Sharjah
                </a>
                <a
                  href="javascript:void(0)"
                  className="headerLocation dropdown-item"
                  data-href="https://beta.dbizle.com/home/setlocation/umm-al-quwain/true"
                >
                  Umm Al Quwain
                </a>
              </div>
            </div>
          </div>
          {user ? (
            <>
              <div className="header-widget hide-under-991">

                <div ref={userMenuRef} className={`header-notifications user-menu ${toggleValue?.userMenu ? 'active' : ''}`} onClick={() => toggle('userMenu')}>
                  <div className="header-notifications-trigger">

                    <a href="javascript:void(0)" className="dataprofile-bb margin-left-15 margin-right-15">
                      <div className="user-details">
                        <div className="user-avatar">
                          <Image
                            src={user?.logo}
                            alt="User Avatar"
                            width={50}
                            height={50}
                            className="img-fluid"
                          />
                        </div>
                        <div className="user-name">
                          {user?.member_name}
                        </div>
                      </div>
                    </a>

                  </div>

                  <div className="header-notifications-dropdown">
                    <ul className="user-menu-small-nav">
                      <li>
                        <a href="/dashboard/">
                          <i className="ri-dashboard-2-line"></i> Dashboard
                        </a>
                      </li>
                      <li>
                        <a role="button" className="my-profile" onClick={(e) => {
                          e.stopPropagation();
                          toggle("profileMenu")
                        }}>
                          <i className="ri-user-line"></i> My Profile <i className="bi bi-chevron-down"></i>
                        </a>
                        <ul className="my-profile-dropdown ps-3" style={{ display: toggleValue?.profileMenu ? "block" : "none" }}>
                          <li>
                            <a href="/my-profile" className="my-profile">
                              <i className="ri-arrow-right-line"></i> My Profile
                            </a>
                          </li>
                          <li>
                            <a href="/jobs/companyprofile">
                              <i className="ri-arrow-right-line"></i> My Recruiter Profile
                            </a>
                          </li>
                          <li>
                            <a href="/jobseekerprofile">
                              <i className="ri-arrow-right-line"></i> My Job Seeker Profile
                            </a>
                          </li>
                          <li>
                            <a href="/jobs/agentprofile">
                              <i className="ri-arrow-right-line"></i> Realstate Agent Profile
                            </a>
                          </li>
                          <li>
                            <a href="/jobs/cardealerprofile">
                              <i className="ri-arrow-right-line"></i> Car Dealer Profile
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li>
                        <a href="/projectclient/all">
                          <i className="ri-megaphone-line"></i> My Ads
                        </a>
                      </li>
                      <li>
                        <a href="https://beta.dbizle.com/dashboard/favorite">
                          <i className="ri-heart-line"></i> My Favourite
                        </a>
                      </li>
                      <li>
                        <a href="https://beta.dbizle.com/dashboard/savesearch">
                          <i className="ri-save-line"></i> My Save Search
                        </a>
                      </li>
                      <li>
                        <a role="button" onClick={handleLogout}>
                          <i className="ri-logout-circle-line"></i> Logout
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>

            </>
          ) : (
            <>
              <div className="header-widget hide-under-991">
                <Link href="/login/" className="log-in-button">
                  <span>Log in or sign up</span>
                </Link>
              </div>
            </>
          )}
        </>
      )}

      <div className="header-widget hide-under-991">
        {!isLoginLayout && (
          <>
            <div className="header-notifications-trigger log-in-button">
              <a
                href="https://beta.dbizle.com/message"
                title="Notification"
              >
                <i className="bi bi-bell"></i>{" "}
                <span className="count" style={{ display: "none" }}></span>
              </a>
            </div>
            <div className="header-notifications-trigger log-in-button">
              <a href="https://beta.dbizle.com/message" title="My Chats">
                <i className="bi bi-chat"></i>{" "}
                <span className="count" style={{ display: "none" }}></span>
              </a>
            </div>
          </>
        )}

        <LanguageSwitcher />
        {!isLoginLayout && (
          <Link
            href="/post-ads"
            className="log-in-button btn btn-primary"
          >
            Post Your Ads
          </Link>
        )}
      </div>

      <span className="mmenu-trigger">
        <button className="hamburger hamburger--collapse" type="button">
          <span className="hamburger-inner"></span>
        </button>
      </span>

      <a href="javascript:void(0)" className="cat-trigger">
        <i className="bi bi-three-dots-vertical"></i>
      </a>
    </div>
  )
}

export default UserLoginSection
