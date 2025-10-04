import React from "react";
import PropTypes from "prop-types";

export default function Navbar(props) {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-${
        props.darkMode ? "dark" : "light"
      } bg-${props.darkMode ? "dark" : "light"}`}
    >
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          {props.title}
        </a>

        {/* Dark Mode Toggle Button */}
        <button className="btn btn-outline-primary" onClick={props.toggleMode}>
          {props.darkMode ? "Enable Light Mode" : "Enable Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  about: PropTypes.string,
  toggleMode: PropTypes.func.isRequired,
  darkMode: PropTypes.bool.isRequired,
};
