"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { FEATURES } from "@/config/features";

import SearchBar from "@/components/search/SearchBar";

import MainHeader from "./MainHeader";
import CompactHeader from "./CompactHeader";
import MobileMenu from "./MobileMenu";

import styles from "./PublicHeader.module.scss";

type MobilePanel = "menu" | "search" | null;


const SCROLL_TOLERANCE = 5;

export default function PublicHeader() {
  const mainHeaderRef = useRef<HTMLDivElement>(null);
  const [compactVisible, setCompactVisible] = useState(false);
  const [panel, setPanel] = useState<MobilePanel>(null);
  const pathname = usePathname();

  function closePanel() {
    setPanel(null);
  }

  function togglePanel(target: MobilePanel) {
    setPanel((current) => (current === target ? null : target));
  }

  useEffect(() => {
    const mainHeader = mainHeaderRef.current;

    if (!mainHeader) return;

    let headerHeight = mainHeader.offsetHeight;
    let previousScroll = Math.max(0, window.scrollY);

    function handleScroll() {
      const scroll = Math.max(0, window.scrollY);
      const difference = scroll - previousScroll;

      if (panel !== null) {
        previousScroll = scroll;
        return;
      }

      if (scroll <= headerHeight) {
        setCompactVisible(false);
        previousScroll = scroll;
        return;
      }

      if (Math.abs(difference) < SCROLL_TOLERANCE) return;

      setCompactVisible(difference < 0);
      previousScroll = scroll;
    }

    const observer = new ResizeObserver(() => {
      headerHeight = mainHeader.offsetHeight;
      handleScroll();
    });

    observer.observe(mainHeader);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [panel]);

  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${styles.headerBreakpoint})`);

    function handleResize() {
      if (desktop.matches) closePanel();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePanel();
    }

    desktop.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (panel === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [panel]);

  const mobileControls = (
    <div className={styles.mobileControls}>
      {FEATURES.searchEnabled && (
        <button
          type="button"
          className={styles.iconButton}
          aria-label={panel === "search" ? "Fechar busca" : "Abrir busca"}
          aria-expanded={panel === "search"}
          aria-controls="mobile-search"
          onClick={() => togglePanel("search")}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
        </button>
      )}

      <button
        type="button"
        className={styles.iconButton}
        aria-label={panel === "menu" ? "Fechar menu" : "Abrir menu"}
        aria-expanded={panel === "menu"}
        aria-controls="mobile-navigation"
        onClick={() => togglePanel("menu")}
      >
        <span
          className={styles.hamburger}
          data-open={panel === "menu"}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
      </button>
    </div>
  );

  return (
    <>
      <div ref={mainHeaderRef}>
        <MainHeader mobileControls={mobileControls} />
      </div>

      <CompactHeader
        visible={compactVisible}
        mobileControls={mobileControls}
      />

      {FEATURES.searchEnabled && (
        <div
          className={styles.mobilePanels}
          data-open={panel !== null}
        >
          <div
            className={styles.overlay}
            onClick={closePanel}
            aria-hidden="true"
          />

          <MobileMenu
            open={panel === "menu"}
            onClose={closePanel}
          />

          <div
            id="mobile-search"
            className={styles.searchPanel}
            data-open={panel === "search"}
            inert={panel !== "search"}
          >
            <SearchBar key={pathname} />
          </div>
        </div>
      )}
    </>
  );
}