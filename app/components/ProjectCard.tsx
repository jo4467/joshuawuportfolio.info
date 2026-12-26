import type { Project } from "../data/projects";

type Props = {
  project: Project;
  onOpen: () => void;
};

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <div className="col-lg-4 col-sm-6 mb-4">
      <a
        className="portfolio-item d-block mx-auto"
        href="#"
        role="button"
        onClick={(e) => {
          e.preventDefault(); // stop the "#" link from jumping to the top
          onOpen();
        }}
      >
        <div className="portfolio-item-caption d-flex align-items-center justify-content-center h-100 w-100">
          <div className="portfolio-item-caption-content text-center text-dark font-weight-bold px-3">
            {project.title}
          </div>
        </div>
        <img className="img-fluid w-100" src={project.image} alt={project.alt} />
      </a>
    </div>
  );
}