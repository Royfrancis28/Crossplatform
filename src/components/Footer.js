import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Sta.Rita College • All Rights Reserved</p>
      <p className="footer-sub">Developed with React.js</p>
    </footer>
  );
}

export default Footer;
