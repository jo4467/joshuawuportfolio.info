"use client";

import { useScrolledPast } from "../hooks/useScrolledPast";

export default function ScrollToTop() {
  const visible = useScrolledPast(100);

  return (
    <div
      className="scroll-to-top d-lg-none position-fixed"
      style={{ display: visible ? "block" : "none" }}
    >
      <a className="d-block text-center text-white rounded" href="#page-top">
        <i className="fa fa-chevron-up"></i>
      </a>
    </div>
  );
}