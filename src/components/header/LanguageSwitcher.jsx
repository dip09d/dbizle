"use client";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const [currentLocale, setCurrentLocale] = useState("en"); // default

  // Detect locale from URL
  useEffect(() => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && ["en", "ar"].includes(segments[0])) {
      setCurrentLocale(segments[0]);
    }
  }, [pathname]);

  const changeLocale = (newLocale) => {
    if (newLocale === currentLocale) return; // do nothing if same

    const segments = pathname.split("/").filter(Boolean);
    Cookies.set("defaultLocale", newLocale);

    if (segments.length === 0) {
      window.location.href = `/${newLocale}`;
      return;
    }

    if (["en", "ar"].includes(segments[0])) {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }

    const newPath = "/" + segments.join("/");
    window.location.href = newPath; // full page reload
  };

  return (
    <div className="dropdown log-in-button">
      <a
        className="btn btn-link dropdown-toggle text-decoration-none"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {currentLocale.toUpperCase()}
      </a>
      <ul className="dropdown-menu">
        <li>
          <a
            className={`dropdown-item setlang ${currentLocale === "en" ? "active" : ""}`}
            role="button"
            data-language="en"
            onClick={() => changeLocale("en")}
          >
            EN
          </a>
        </li>
        <li>
          <a
            className={`dropdown-item setlang ${currentLocale === "ar" ? "active" : ""}`}
            role="button"
            data-language="ar"
            onClick={() => changeLocale("ar")}
          >
            AR
          </a>
        </li>
      </ul>
    </div>
  );
}
