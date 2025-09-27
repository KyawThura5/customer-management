import React from "react";
import reactLogo from "../assets/react.svg";

const HeaderComponent = () => {
  return (
    <div>
      <header>
        <nav className="navbar navbar-dark bg-dark">
          <a className="navbar-brand" href="#">
            <img
              src={reactLogo}
              alt="React Logo"
              style={{ width: "30px", marginRight: "10px" }}
            />
            React App
          </a>
        </nav>
      </header>
    </div>
  );
};

export default HeaderComponent;
