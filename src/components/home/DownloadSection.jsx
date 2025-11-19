"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import style from "./home.module.css"

export default function DownloadApp() {
  return (
    <section className={`section ${style.download_app} pb-0`}>
      <div className="container-lg">
        <div className="row align-items-end">
          <aside className="col-lg-8 col-12">
            <div className="section-headline">
              <h3>Download our App now</h3>

              <div className="d-flex gap-3">
                <div className="app">
                  <Link
                    href="https://play.google.com/store/apps/details?id=io.dbizle.cap&hl=en"
                    className="me-3"
                  >
                    <Image
                      src="https://beta.dbizle.com/themes/default/assets/images/google_play.png"
                      alt="Google Play"
                      width={212}
                      height={64}
                      className="img-fluid"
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
                      className="img-fluid"
                    />
                  </Link>
                  <span className="coming-soon position-absolute">Coming Soon</span>
                </div>
              </div>
            </div>
          </aside>

          <aside className="col-lg-4 col-12 d-none d-lg-block">
            <Image
              src="https://beta.dbizle.com/themes/default/assets/images/dbizle-app.png"
              alt="dbizle-app"
              width={400}
              height={400}
              className="img-fluid"
            />
          </aside>
        </div>
      </div>
    </section>
  );
}
