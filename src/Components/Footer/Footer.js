import React from 'react'

export default function Footer() {
    let now = new Date();
let year = now.getFullYear();

return (
  <footer className="footer-section">

    {/* GLOW EFFECT */}
    <div className="footer-glow"></div>

    {/* PARTICLES */}
    <div className="footer-particles">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div className="container position-relative" style={{ zIndex: "5" }}>

      <div className="row align-items-center gy-4">

        {/* LEFT SIDE */}
        <div className="col-lg-6 text-center text-lg-start">

          <h2 className="footer-logo">
            <i className="fa-solid fa-code me-2"></i>
            My Website
          </h2>

          <p className="footer-text mb-0">
            Modern React & Bootstrap UI Design with
            premium animations and futuristic styling.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-lg-6">

          <div className="footer-social d-flex justify-content-center justify-content-lg-end gap-3">

            <a href="#" className="social-icon">
              <i className="fa-brands fa-facebook-f"></i>
            </a>

            <a href="#" className="social-icon">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" className="social-icon">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>

            <a href="#" className="social-icon">
              <i className="fa-brands fa-github"></i>
            </a>

          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom text-center mt-5">

        <p className="mb-0">
          © {year} All Rights Reserved | Designed By
          <span> My Website</span>
        </p>

      </div>

    </div>

  </footer>
);
}
