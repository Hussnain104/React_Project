import React from 'react'

export default function Contact() {
  return (
    <section className="contact-section py-5">

  {/* BACKGROUND GLOW */}
  <div className="contact-bg-glow"></div>

  {/* FLOATING PARTICLES */}
  <div className="contact-particles">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="container position-relative">

    {/* HEADING */}
    <div className="text-center mb-5 contact-heading">

      <span className="contact-badge">
        🚀 Contact With Us
      </span>

      <h1 className="contact-title mt-4">
        Let's Build Something <span>Amazing</span>
      </h1>

      <p className="contact-subtitle mt-3">
        Feel free to contact us anytime for modern
        websites, UI/UX designs and React projects.
      </p>

    </div>

    {/* FORM */}
    <div className="row justify-content-center">

      <div className="col-lg-7">

        <div className="contact-card">

          {/* TOP LIGHT */}
          <div className="card-light"></div>

          <form>

            <div className="row">

              {/* NAME */}
              <div className="col-md-6 mb-4">
                <label className="form-label">
                  Your Name
                </label>

                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="Enter your name"
                />
              </div>

              {/* EMAIL */}
              <div className="col-md-6 mb-4">
                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control custom-input"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            {/* SUBJECT */}
            <div className="mb-4">
              <label className="form-label">
                Subject
              </label>

              <input
                type="text"
                className="form-control custom-input"
                placeholder="Enter subject"
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-4">
              <label className="form-label">
                Message
              </label>

              <textarea
                rows="5"
                className="form-control custom-input"
                placeholder="Write your message..."
              ></textarea>
            </div>

            {/* BUTTON */}
            <button className="contact-btn w-100">
              <span>Send Message</span>
              <i className="fa-solid fa-paper-plane"></i>
            </button>

          </form>

        </div>

      </div>

    </div>

  </div>
</section>
  )
}
