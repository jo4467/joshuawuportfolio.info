"use client";

import { useEffect, useState } from "react";

export function useScrolledPast(pixels: number) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > pixels);
    onScroll(); // check once on load
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll); // clean up
  }, [pixels]);

  return scrolled;
}