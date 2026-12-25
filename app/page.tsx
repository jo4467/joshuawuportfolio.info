export default function Home() {
  return (
    <>
      {/* Masthead */}
      <header className="masthead bg-primary text-white text-center">
        <div className="container d-flex align-items-center flex-column">
          <img className="masthead-avatar mb-5" src="/assets/img/headshot.jpg" alt="Joshua Wu" />
          <h1 className="masthead-heading mb-0">Joshua Wu</h1>

          <div className="divider-custom divider-light">
            <div className="divider-custom-line"></div>
            <div className="divider-custom-icon" aria-hidden="true">
              <i className="fas fa-hexagon-nodes-bolt"></i>
              <span className="icon-line"></span>
              <i className="fas fa-graduation-cap"></i>
              <span className="icon-line"></span>
              <i className="fas fa-gauge-high"></i>
              <span className="icon-line"></span>
              <i className="fas fa-robot"></i>
            </div>
            <div className="divider-custom-line"></div>
          </div>

          <p className="pre-wrap masthead-subheading font-weight-light mb-0">
            Mechatronics - Machine Learning - Controls - Robotics
          </p>
        </div>

        <div className="row mx-0 justify-content-center mt-4">
          <div className="col-lg-4 d-flex justify-content-center">
            <a href="/assets/Wu_Joshua_Resume.pdf" download className="btn btn-primary mx-2 btn-lg d-flex flex-column align-items-center">
              <i className="fas fa-file fa-3x mb-2"></i>
              <span>Resume Download</span>
            </a>
            <a href="/assets/Wu_Joshua_CV.pdf" download className="btn btn-primary mx-2 btn-lg d-flex flex-column align-items-center">
              <i className="fas fa-file-lines fa-3x mb-2"></i>
              <span>CV Download</span>
            </a>
          </div>
        </div>
      </header>

      {/* About */}
      <section className="page-section text-black mb-0" id="about">
        <div className="container">
          <div className="text-center">
            <h2 className="page-section-heading d-inline-block text-black">ABOUT</h2>
          </div>
          <div className="divider-custom">
            <div className="divider-custom-line"></div>
            <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
            <div className="divider-custom-line"></div>
          </div>
          <div className="row">
            <div className="col-lg-4 ml-auto">
              <p className="pre-wrap lead">
                I am a first year Master&apos;s in Robotics at the University of Pennsylvania graduating{" "}
                <strong style={{ fontWeight: "bold" }}>May 2028</strong>. I am currently seeking{" "}
                <strong style={{ fontWeight: "bold" }}>Internship and Co-Op</strong> opportunities for{" "}
                <strong style={{ fontWeight: "bold" }}>Summer and Fall 2027</strong>.
              </p>
            </div>
            <div className="col-lg-4 mr-auto">
              <p className="pre-wrap lead">
                I have extensive experience in many skills across disciplines from my participation in
                engineering clubs, research labs, coursework, and personal projects. Please feel free to
                browse some of the projects I have previously worked on under the portfolio tab!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="page-section" id="contact">
        <div className="container">
          <div className="text-center">
            <h2 className="page-section-heading text-secondary d-inline-block mb-0">CONTACT</h2>
          </div>
          <div className="divider-custom">
            <div className="divider-custom-line"></div>
            <div className="divider-custom-icon"><i className="fas fa-star"></i></div>
            <div className="divider-custom-line"></div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <div className="icon-contact mb-3"><i className="fas fa-mobile-alt"></i></div>
                <div className="text-muted">Phone</div>
                <div className="lead font-weight-bold">+1 (404) 971-0536</div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <div className="icon-contact mb-3"><i className="far fa-envelope"></i></div>
                <div className="text-muted">Email</div>
                <a className="lead font-weight-bold" href="mailto:jo4467x@gmail.com">jo4467x@gmail.com</a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="d-flex flex-column align-items-center">
                <a href="https://www.linkedin.com/in/joshua-wu-879797168" target="_blank" rel="noopener noreferrer" className="btn icon-contact mb-3">
                  <i className="fab fa-fw fa-linkedin-in"></i>
                </a>
                <div className="text-muted">LinkedIn</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}