import React from 'react'

export default function Blogs() {
  return (
    <section className="blog-section">

  {/* GLOW */}
  <div className="blog-glow"></div>

  {/* PARTICLES */}
  <div className="blog-particles">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="container position-relative" style={{zIndex:"5"}}>

    {/* HEADING */}
    <div className="text-center mb-5 blog-heading">

      <div className="blog-badge">
        Latest Articles
      </div>

      <h1 className="blog-title">
        Latest <span>Blogs</span>
      </h1>

      <p className="blog-subtitle">
        Explore modern web development articles, UI inspiration,
        React tutorials and Bootstrap design updates.
      </p>

    </div>

    <div className="row">

      {/* BLOG 1 */}
      <div className="col-lg-4 col-md-6 mb-4">

        <div className="blog-card card-1 h-100">

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            className="img-fluid w-100 blog-img"
            alt="Blog"
          />

          <div className="blog-card-body">

            <h4 className="blog-card-title">
              React Development
            </h4>

            <p className="blog-card-text">
              Learn how to build modern and scalable websites
              using React.js with advanced UI techniques.
            </p>

            <button className="blog-btn">
              Read More
            </button>

          </div>

        </div>

      </div>

      {/* BLOG 2 */}
      <div className="col-lg-4 col-md-6 mb-4">

        <div className="blog-card card-2 h-100">

          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
            className="img-fluid w-100 blog-img"
            alt="Blog"
          />

          <div className="blog-card-body">

            <h4 className="blog-card-title">
              Bootstrap Design
            </h4>

            <p className="blog-card-text">
              Create fully responsive and premium UI designs
              using Bootstrap and modern CSS animations.
            </p>

            <button className="blog-btn">
              Read More
            </button>

          </div>

        </div>

      </div>

      {/* BLOG 3 */}
      <div className="col-lg-4 col-md-6 mb-4">

        <div className="blog-card card-3 h-100">

          <img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
            className="img-fluid w-100 blog-img"
            alt="Blog"
          />

          <div className="blog-card-body">

            <h4 className="blog-card-title">
              JavaScript Tips
            </h4>

            <p className="blog-card-text">
              Improve your JavaScript skills with advanced coding
              tricks and performance optimization techniques.
            </p>

            <button className="blog-btn">
              Read More
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
  )
}
