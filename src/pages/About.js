import React from 'react'

export default function About() {
  return (
<section className="about-section py-5">
  <div className="container">
    <div className="row align-items-center ">

      {/* IMAGE SIDE */}
      <div className="col-lg-6 text-center mb-5 mb-lg-0">

        <div className="about-image-wrapper">

          {/* Glow */}
          <div className="about-glow"></div>

          {/* Circle */}
          <div className="about-circle"></div>

          {/* Floating Dots */}
          <div className="floating-dots">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="About"
            className="img-fluid about-image"
          />
        </div>

      </div>

      {/* CONTENT SIDE */}
      <div className="col-lg-6">

        <div className="about-content">

          <span className="about-badge">
            🚀 Modern UI Design
          </span>

          <h1 className="about-title mt-4">
            We Build <span>Creative Digital</span> Experiences
          </h1>

          <p className="about-text mt-4">
            We create modern and responsive websites using
            React.js and Bootstrap with advanced UI/UX,
            animations and clean coding structure.
          </p>

          <p className="about-text">
            Our goal is to build high quality websites
            with smooth performance, responsive layouts,
            premium animations and futuristic designs.
          </p>

          {/* FEATURES */}
          <div className="row mt-4 g-4">

            <div className="col-sm-6">
              <div className="feature-card">
                <i className="fa-solid fa-code"></i>
                <h5>Clean Code</h5>
                <p>Professional coding structure.</p>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="feature-card">
                <i className="fa-solid fa-laptop-code"></i>
                <h5>Responsive</h5>
                <p>Mobile friendly UI design.</p>
              </div>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="mt-5 d-flex flex-wrap gap-3">

            <button className="about-btn-primary">
              Explore More
            </button>

            <button className="about-btn-secondary">
              Watch Demo
            </button>

          </div>

        </div>

      </div>

    </div>
  </div>
</section>
  )
}
