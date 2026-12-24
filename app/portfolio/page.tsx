import type { Metadata } from "next";
import PortfolioGrid from "../components/PortfolioGrid";
import { projects, research } from "../data/projects";

export const metadata: Metadata = {
  title: "Portfolio | Joshua Wu Portfolio Site",
};

export default function PortfolioPage() {
  return (
    <section className="page-section portfolio" id="portfolio-content">
      <div className="container">
        <div className="text-center">
          <h2 className="page-section-heading d-inline-block">PORTFOLIO</h2>
        </div>
        <div className="divider-custom">
          <div className="divider-custom-line"></div>
          <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
          <div className="divider-custom-line"></div>
        </div>

        <h3 className="text-center mb-4">Projects</h3>
        <PortfolioGrid projects={projects} />

        <h3 className="text-center mb-4 mt-5">Research</h3>
        <PortfolioGrid projects={research} />
      </div>
    </section>
  );
}