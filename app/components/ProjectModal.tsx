"use client";

import { useEffect } from "react";
import type { Project } from "../data/projects";

type Props = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open"); // stops the page behind from scrolling
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  return (
    <>
      <div
        className="portfolio-modal modal fade show"
        style={{ display: "block" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose(); // clicked the dark area outside
        }}
      >
        <div className="modal-dialog modal-xl">
          <div className="modal-content">
            <button className="close" type="button" aria-label="Close" onClick={onClose}>
              <span aria-hidden="true"><i className="fas fa-times"></i></span>
            </button>
            <div className="modal-body text-center">
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <h2 className="portfolio-modal-title mb-0" id="modal-title">{project.title}</h2>
                    <div className="divider-custom">
                      <div className="divider-custom-line"></div>
                      <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
                      <div className="divider-custom-line"></div>
                    </div>

                    {project.sideBySide ? (
                      <div className="d-flex mb-3" style={{ gap: "0.75rem" }}>
                        {project.sideBySide.map((img) => (
                          <img
                            key={img.src}
                            className="rounded"
                            style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "1", objectFit: "cover" }}
                            src={img.src}
                            alt={img.alt}
                          />
                        ))}
                      </div>
                    ) : (
                      <figure className="mb-3">
                        <img className="img-fluid rounded" src={project.image} alt={project.alt} />
                        {project.imageCaption && <figcaption className="text-muted mt-1">{project.imageCaption}</figcaption>}
                      </figure>
                    )}

                    {project.description ? (
                      <div className="text-left mb-5">
                        {Array.isArray(project.description) ? (
                          <ul className="mb-3 pl-4">
                            {project.description.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mb-0">{project.description}</p>
                        )}
                        {project.links?.map((link) => (
                          <p className="mb-0" key={link.url}>
                            {link.label}:{" "}
                            <a href={link.url} target="_blank" rel="noopener noreferrer">
                              {link.text ?? link.url}
                            </a>
                          </p>
                        ))}
                        {project.skills && (
                          <p className="mb-0">Tools/Skills used: {project.skills.join(", ")}</p>
                        )}
                      </div>
                    ) : (
                      <p className="mb-5">Work in Progress</p>
                    )}

                    {project.extraImages?.map((img) => (
                      <figure key={img.src} className={img.caption ? "mb-4" : "mb-3"}>
                        <img className="img-fluid rounded" src={img.src} alt={img.alt} />
                        {img.caption && <figcaption className="text-muted mt-1">{img.caption}</figcaption>}
                      </figure>
                    ))}

                    {project.sampleText && (
                      <div className="text-left mt-3 mb-5">
                        <h5>{project.sampleText.label}</h5>
                        <blockquote className="border rounded bg-light p-3 mb-0 font-italic">
                          {project.sampleText.text}
                        </blockquote>
                      </div>
                    )}

                    <button className="btn btn-primary" type="button" onClick={onClose}>
                      <i className="fas fa-times mr-1"></i>Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}