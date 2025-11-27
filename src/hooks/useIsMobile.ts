import { useEffect, useState } from "react";

/**
 * Hook to detect if the current viewport is mobile
 * Uses 850px breakpoint to match draftigo implementation
 */
const useIsMobile = () => {
  // Use lazy initializer to avoid SSR issues and synchronous setState
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 850px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 850px)");

    // Handler for changes
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    // Add listener
    mediaQuery.addEventListener("change", handleChange);

    // Cleanup
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return isMobile;
};

export default useIsMobile;
