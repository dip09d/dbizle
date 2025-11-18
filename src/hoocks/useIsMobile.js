import { useState, useEffect } from "react";

const useIsMobile = (breakpoint = 992, debounceTime = 200) => {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return null;
    return window.innerWidth <= breakpoint;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let timeoutId = null;
    let lastIsMobile = window.innerWidth <= breakpoint;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const currentIsMobile = window.innerWidth <= breakpoint;
        if (currentIsMobile !== lastIsMobile) {
          lastIsMobile = currentIsMobile;
          setIsMobile(currentIsMobile);

          // Reload page only once per breakpoint change
          window.location.reload();
        }
      }, debounceTime);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, [breakpoint, debounceTime]);

  return isMobile;
};

export default useIsMobile;
