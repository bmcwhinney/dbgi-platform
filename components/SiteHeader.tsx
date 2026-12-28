"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, SearchIcon, CloseIcon } from "./icons";
import { Logo } from "./Logo";
import { SavedLink } from "./SavedLink";
import { FORMATS, NAV, SECTORS } from "@/types/content";

// Height of the pinned top strip; keep in step with --bar-h in globals.css.
const TOP_BAR_HEIGHT = 64;

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [markVisible, setMarkVisible] = useState(false);
  const [navDocked, setNavDocked] = useState(false);
  const mastheadRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // The compact mark takes over as the masthead logo passes under the top strip,
  // and the nav ribbon docks once the whole masthead has gone.
  useEffect(() => {
    const masthead = mastheadRef.current;
    const logo = logoRef.current;
    if (!masthead || !logo) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === logo) setMarkVisible(!entry.isIntersecting);
          else setNavDocked(!entry.isIntersecting);
        }
      },
      { rootMargin: `-${TOP_BAR_HEIGHT}px 0px 0px 0px` },
    );
    observer.observe(masthead);
    observer.observe(logo);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const menuButton = menuRef.current;
    document.addEventListener("keydown", onKey);
    // Holding the page still removes its scroll bar; keep that width so nothing shifts sideways.
    const scrollBar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollBar}px`;
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      menuButton?.focus({ preventScroll: true });
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={markVisible ? "top-bar has-mark" : "top-bar"}>
        <div className="top-left">
          <button
            ref={menuRef}
            className="bar-link"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
            <span className="menu-word">Menu</span>
          </button>
          <Link href="/search" className="bar-link phone-only" aria-label="Search">
            <SearchIcon />
          </Link>
          <Link href="/about" className="bar-link not-phone">
            About
          </Link>
        </div>
        <div className="top-middle">
          <Link href="/" className="top-mark" aria-label="DBGI home">
            <Logo />
          </Link>
        </div>
        <div className="top-right">
          <Link href="/search" className="bar-link not-phone" aria-label="Search">
            <SearchIcon />
            <span className="menu-word">Search</span>
          </Link>
          <SavedLink />
          <a href="#newsletter" className="button">
            Subscribe
          </a>
        </div>
      </header>

      <section className="masthead-row" ref={mastheadRef}>
        <aside className="masthead-aside left">
          <Image
            src="/images/reporting-from-portsmouth.png"
            alt="Illustration of a coconut pen"
            width={184}
            height={172}
            loading="eager"
          />
          <div className="dispatch-caption">Reporting from Portsmouth Dominica</div>
        </aside>

        <div className="masthead-brand">
          <Link href="/" className="masthead-logo" ref={logoRef} aria-label="DBGI home">
            <Logo />
          </Link>
          <p className="masthead-tagline">Dominica Business Growth &amp; Innovation</p>
        </div>

        <aside className="masthead-aside right">
          <Image
            src="/images/founder-dispatch-parrot.png"
            alt="Sisserou parrot carrying a dispatch envelope"
            width={184}
            height={143}
            loading="eager"
          />
          <div className="dispatch-caption">Weekly business news from the nature isle</div>
        </aside>
      </section>

      <nav className={navDocked ? "nav-strip is-docked" : "nav-strip"} aria-label="Main navigation">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname?.startsWith(item.href) ? "active" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {drawerOpen && (
        <>
          <div className="nav-drawer-overlay" onClick={() => setDrawerOpen(false)} />
          <div className="nav-drawer" role="dialog" aria-modal="true" aria-label="Site menu">
            <div className="nav-drawer-header">
              <Link href="/" className="nav-drawer-logo" aria-label="DBGI home">
                <Logo />
              </Link>
              <button
                ref={closeRef}
                className="nav-drawer-close"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="nav-drawer-group primary" aria-label="Main">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav className="nav-drawer-group" aria-label="Sectors">
              <div className="nav-drawer-label">Sectors</div>
              {SECTORS.map((sector) => (
                <Link key={sector.slug} href={`/sectors/${sector.slug}`}>
                  {sector.label}
                </Link>
              ))}
            </nav>

            <nav className="nav-drawer-group pairs" aria-label="In the Journal">
              <div className="nav-drawer-label">In the Journal</div>
              {FORMATS.map((format) => (
                <Link key={format.slug} href={`/journal/format/${format.slug}`}>
                  {format.series}
                </Link>
              ))}
            </nav>

            <nav className="nav-drawer-group pairs" aria-label="More">
              <Link href="/saved">Saved stories</Link>
              <Link href="/about">About DBGI</Link>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
