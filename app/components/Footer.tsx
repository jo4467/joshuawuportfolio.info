export default function Footer() {
  return (
    <footer className="footer text-center">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-5 mb-lg-0">
            <h4 className="mb-4">LOCATION</h4>
            <p className="lead mb-0">
              Philadelphia, Pennsylvania<br />
              Atlanta, Georgia<br />
              Auckland, New Zealand
            </p>
          </div>

          <div className="col-lg-4 mb-5 mb-lg-0">
            <h4 className="mb-4">OTHER LINKS</h4>
            <a className="btn btn-outline-light btn-social mx-1" href="https://www.linkedin.com/in/joshua-wu-879797168" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-fw fa-linkedin-in"></i>
            </a>
            <a className="btn btn-outline-light btn-social mx-1" href="https://github.com/jo4467" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-fw fa-github"></i>
            </a>
          </div>

          <div className="col-lg-4">
            <h4 className="mb-4">ABOUT WEBSITE</h4>
            <ul style={{ textAlign: "left", paddingLeft: "1.2rem" }}>
              <li>Bootstrap Template downloaded from Start Bootstrap</li>
              <li>Rebuilt with Next.js, React, and TypeScript</li>
              <li>Version Control through Git and GitHub Pages used to deploy</li>
              <li>Domain from Porkbun</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}