import React from 'react'

export default function Hero() {
  return (
 <section className="hero-section">

  {/* Animated Stars */}
  <div className="stars">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="container my-5">
    <div className="row align-items-center ">

      {/* LEFT SIDE */}
      <div className="col-lg-6 text-center text-lg-start hero-content">

        <span className="hero-badge">
          🚀 Modern React Website
        </span>

        <h1 className="hero-title mt-4">
          Build Amazing <span>Modern Websites</span> With React
        </h1>

        <p className="hero-text mt-4">
          Create beautiful, responsive and animated websites using
          React, Bootstrap and modern UI design techniques.
        </p>

        <div className="hero-btns mt-4">

          <button className="btn hero-btn-primary">
            Get Started
          </button>

          <button className="btn hero-btn-secondary ">
            Explore More
          </button>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="col-lg-6 text-center mt-5 mt-lg-0">

        <div className="hero-image-wrapper">

          {/* ROTATING CIRCLE */}
          <div className="circle-animation"></div>

          {/* IMAGE */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="Hero"
            className="img-fluid hero-image"
          />

        </div>

      </div>

    </div>
  </div>
</section>
  )
}
