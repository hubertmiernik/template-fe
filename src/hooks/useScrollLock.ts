import { useCallback, useRef } from "react";
import useIsMobile from "./useIsMobile";

interface UseScrollLockOptions {
  enabled?: boolean;
}

interface ScrollPosition {
  x: number;
  y: number;
  containerScrollTop?: number;
}

/**
 * Hook to lock scrolling on mobile when input is focused
 * Prevents layout jumping/scrolling when keyboard appears
 */
const useScrollLock = (options: UseScrollLockOptions = {}) => {
  const { enabled = true } = options;
  const isMobile = useIsMobile();
  const scrollPosition = useRef<ScrollPosition>({ x: 0, y: 0 });
  const isLocked = useRef(false);
  const scrollContainerRef = useRef<HTMLElement | null>(null);

  /**
   * Prevent scroll event handler - declared first as it's used by other callbacks
   */
  const preventScroll = useCallback((e: Event) => {
    if (isLocked.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  /**
   * Lock scroll - prevents all scrolling behavior
   */
  const lockScroll = useCallback(
    (container?: HTMLElement | null) => {
      if (!enabled || !isMobile || isLocked.current) return;

      // Save current scroll positions
      scrollPosition.current = {
        x: window.scrollX || window.pageXOffset,
        y: window.scrollY || window.pageYOffset,
        containerScrollTop: container?.scrollTop || 0,
      };

      // Store container reference
      if (container) {
        scrollContainerRef.current = container;
      }

      // Lock body scroll
      const body = document.body;
      const scrollY = scrollPosition.current.y;

      body.style.position = "fixed";
      body.style.top = `-${scrollY}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
      body.classList.add("scroll-lock");

      // Lock container scroll if provided
      if (container) {
        container.classList.add("scroll-lock-container");
        container.style.overflow = "hidden";
        container.style.touchAction = "none";
      }

      // Prevent window scroll
      window.addEventListener("scroll", preventScroll, { passive: false });
      window.addEventListener("touchmove", preventScroll, { passive: false });

      isLocked.current = true;
    },
    [enabled, isMobile, preventScroll]
  );

  /**
   * Unlock scroll - restores scrolling behavior
   */
  const unlockScroll = useCallback(() => {
    if (!enabled || !isMobile || !isLocked.current) return;

    const body = document.body;
    const container = scrollContainerRef.current;

    // Unlock body scroll
    body.style.position = "";
    body.style.top = "";
    body.style.left = "";
    body.style.right = "";
    body.style.width = "";
    body.classList.remove("scroll-lock");

    // Restore scroll position
    window.scrollTo(scrollPosition.current.x, scrollPosition.current.y);

    // Unlock container scroll if it exists
    if (container) {
      container.classList.remove("scroll-lock-container");
      container.style.overflow = "";
      container.style.touchAction = "";

      // Restore container scroll position
      if (scrollPosition.current.containerScrollTop !== undefined) {
        container.scrollTop = scrollPosition.current.containerScrollTop;
      }
    }

    // Remove event listeners
    window.removeEventListener("scroll", preventScroll);
    window.removeEventListener("touchmove", preventScroll);

    isLocked.current = false;
    scrollContainerRef.current = null;
  }, [enabled, isMobile, preventScroll]);

  /**
   * Handle input focus - locks scroll
   */
  const handleInputFocus = useCallback(
    (container?: HTMLElement | null) => {
      lockScroll(container);
    },
    [lockScroll]
  );

  /**
   * Handle input blur - unlocks scroll
   */
  const handleInputBlur = useCallback(() => {
    unlockScroll();
  }, [unlockScroll]);

  // Return getter function to avoid reading ref during render
  const getIsLocked = useCallback(() => isLocked.current, []);

  return {
    lockScroll,
    unlockScroll,
    handleInputFocus,
    handleInputBlur,
    getIsLocked,
    isMobile,
  };
};

export default useScrollLock;
