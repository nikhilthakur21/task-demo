import React from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      <nav>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
          <div class="container-fluid">
            <a class="navbar-brand" href="#">
              Navbar
            </a>
            <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNavAltMarkup"
              aria-controls="navbarNavAltMarkup"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div class="navbar-nav gap-5">

                <NavLink to="/">Home</NavLink>
                <NavLink to="/addtask">addtask</NavLink>
                <NavLink to="/showtask">showtask</NavLink>
                
                
              </div>
            </div>
          </div>
        </nav>
      </nav>
    </>
  );
};

export default Home;
