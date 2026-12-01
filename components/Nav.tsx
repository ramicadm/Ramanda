"use client";
import { useEffect, useState } from "react";

// Sticky menu: clear over the banner, frosted sage once the page scrolls.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`} aria-label="Sections">
      <a href="#top" className="nav-mark">R &amp; A</a>
      <div className="nav-links">
        <a href="#story">Our Story</a>
        <a href="#schedule">Schedule</a>
        <a href="#party">Wedding Party</a>
        <a href="#details">Registry &amp; Hotels</a>
      </div>
    </nav>
  );
}
