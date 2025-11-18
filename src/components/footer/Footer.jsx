import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer({ states = [], categoryList = [] }) {
  return (
    <footer className="full-footer" id="footer">
      {/* Footer Middle Section */}
      <div className="footer-middle-section">
        <div className="container">
          <div className="row">

            {/* Company Links */}
            <div className="col-lg-3 col-md-4">
              <div className="footer-links">
                <h5>Company</h5>
                <ul>
                  <li><Link href="/about-us">About Us</Link></li>
                  <li><Link href="/contact-us">Contact</Link></li>
                  <li><Link href="/help">Help</Link></li>
                  <li><Link href="/terms-and-conditions">Terms Of Use</Link></li>
                  <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                  <li><Link href="/blog">Blogs</Link></li>
                  <li><Link href="/advertise-with-us">Advertisement with us</Link></li>
                </ul>
              </div>
            </div>

            {/* City Links (Dynamic) */}

            <div className="col-lg-3 col-md-4">
              <div className="footer-links">
                <h5>City</h5>
                <ul>
                  {
                    states && states.length > 0 ? (
                      states.map((city) => (
                        <li key={city.state_id}>
                          <Link href={`/home/setlocation/${city.state_key}/true`}>
                            {city.state_name}
                          </Link>
                        </li>
                      ))
                    ) : (
                      ''
                    )}
                </ul>
              </div>
            </div>

            {/* Main Categories (Dynamic) */}
            <div className="col-lg-3 col-md-4">
              <div className="footer-links">
                <h5>Main Categories</h5>
                <ul>
                  {
                    categoryList && categoryList.length > 0 ? (
                      categoryList.map((cat) => (
                        <li key={cat.category_id}>
                          <Link href={`/ads-list/${cat.category_key}-c-${cat.category_id}`}>
                            {cat.category_name}
                          </Link>
                        </li>
                      ))
                    ) : (
                      ''
                    )}
                </ul>
              </div>
            </div>

            {/* Social & App Links */}
            <div className="col-lg-3 col-md-4">
              <div className="footer-links">
                <h5>Social Network</h5>
                <ul className="footer-social-links mb-4">
                  <li>
                    <Link href="https://www.facebook.com/DbizleClassified" target="_blank">
                      <i className="ri-facebook-fill"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.instagram.com/dbizleclassified/" target="_blank">
                      <i className="ri-instagram-fill"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.linkedin.com/company/dbizle/" target="_blank">
                      <i className="ri-linkedin-fill"></i>
                    </Link>
                  </li>
                </ul>

                {/* App Buttons */}
                <div className="app mb-2">
                  <Link
                    href="https://play.google.com/store/apps/details?id=io.dbizle.cap"
                    target="_blank"
                  >
                    <Image
                      src="https://beta.dbizle.com/themes/default/assets/images/google_play.png"
                      alt="Google Play"
                      width={212}
                      height={64}
                      style={{
                        width: "100%",
                        height: "auto",   // 👈 this fixes the warning
                        maxWidth: "212px" // 👈 keeps your original proportion
                      }}
                      priority
                    />
                  </Link>
                </div>
                <div className="app position-relative">
                  <Link href="#">
                    <Image
                      src="https://beta.dbizle.com/themes/default/assets/images/app_store.png"
                      alt="App Store"
                      width={212}
                      height={64}
                      style={{
                        width: "100%",
                        height: "auto",   // 👈 same fix here
                        maxWidth: "212px"
                      }}
                      priority
                    />
                    <span className="coming-soon position-absolute">Coming Soon</span>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="footer-bottom-section">
        <div className="container">
          <p>© 2025 <strong>dbizle.com</strong>. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
