import React from 'react'

export default function Navbar() {
  return (
   
     <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">

    {/* LOGO */}
    <a className="navbar-brand" href="#">
      <i className="fa-solid fa-code me-2"></i>
      My App
    </a>

    {/* TOGGLER */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* NAVBAR */}
    <div className="collapse navbar-collapse" id="navbarSupportedContent">

      {/* LEFT MENU */}
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

        <li className="nav-item">
          <a className="nav-link active" href="#">
            Home
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#">
            About
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#">
            Contact
          </a>
        </li>

        {/* DROPDOWN */}
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
          >
            Hooks
          </a>

          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item" href="#">
                useState
              </a>
            </li>

            <li>
              <a className="dropdown-item" href="#">
                useEffect
              </a>
            </li>

            <li>
              <a className="dropdown-item" href="#">
                useRef
              </a>
            </li>

            <li>
              <a className="dropdown-item" href="#">
                useMemo
              </a>
            </li>
          </ul>
        </li>

      </ul>

      {/* SEARCH */}
      <form className="d-flex">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search Here..."
        />

        <button className="btn btn-outline-success" type="submit">
          Search
        </button>
      </form>

    </div>
  </div>
</nav>
   

  )
}
