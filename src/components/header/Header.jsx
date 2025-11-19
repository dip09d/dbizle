import Image from "next/image";
import Link from "next/link";
import UserLoginSection from "./UserLoginSection";
import { getData } from "@/libs/getData";
import LanguageSwitcher from "./LanguageSwitcher";
import style from './header.module.css';
import CategoryList from "./CategoryList";

export default async function Header({ isLoginLayout = false, cookieStore = {} , categoryList }) {
  const { data, error } = await getData({ url: '/get_user_login', cookieStore: cookieStore });


  return (
    <>
      <header id="header-container" className={style.header_container}>
        <div id="header" className={style.header}>
          <div className="container-lg">
            <div className="left-side">
              <div id="logo">
                <Link href="/">
                  <Image
                    src="https://beta.dbizle.com/themes/default/assets/images/logo.png"
                    alt="Dbizle Logo"
                    width={180}
                    height={60}
                    priority
                  />
                </Link>
              </div>

              <nav id="navigation">
                <ul id="responsive" className="visible-under-991">
                  {/* <li><a href="https://beta.dbizle.com/message">My Chats</a></li> */}
                  <LanguageSwitcher />
                  <li>
                    <a href="https://beta.dbizle.com/post-ads-select-city">
                      Post Your Ads
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="icon-feather-map-pin"></i> All Cities (UAE)
                    </a>
                    <ul>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/abu-dhabi/true"
                        >
                          Abu Dhabi
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/dubai/true"
                        >
                          Dubai
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/al-ain/true"
                        >
                          Al Ain
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/ajman/true"
                        >
                          Ajman
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/fujairah/true"
                        >
                          Fujairah
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/ras-al-khaimah/true"
                        >
                          Ras Al Khaimah
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/sharjah/true"
                        >
                          Sharjah
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0)"
                          className="headerLocation"
                          data-href="https://beta.dbizle.com/home/setlocation/umm-al-quwain/true"
                        >
                          Umm Al Quwain
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/login/">Log In</Link>
                  </li>
                  <li>
                    <Link href="/sign-up/">Register</Link>
                  </li>
                </ul>
              </nav>
              <div className="clearfix"></div>
            </div>
            <UserLoginSection isLoginLayout={isLoginLayout} data={data} />
          </div>
        </div>
      </header>

      {
        !isLoginLayout && (
          <CategoryList categoryList={categoryList}/>
        )
      }

    </>
  );
}
