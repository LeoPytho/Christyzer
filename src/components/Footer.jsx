/* eslint-disable jsx-a11y/anchor-has-content */
import React from "react";
import "../style/Footer.css";
import logo from "../assets/logo_cztr-removebg-preview.png";
import LogoTwitter from "../assets/LogoTwitter";
import LogoIG from "../assets/LogoIG";
import LogoTiktok from "../assets/LogoTiktok";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="structured-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src={logo}
              alt="Christyzer Logo"
              className="footer-logo-img-large"
            />
            <div className="footer-text-block">
              <h4 className="footer-logo-text">Christyzer</h4>
              <p className="footer-description">
                Official Fanbase of Angelina Christy, 7th Generation of JKT48.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom d-flex justify-content-between">
          <p>#StruggleWithG20WingUP</p>
          <div className="d-flex gap-3">
            <Link
              to={"https://x.com/Christyzer"}
              target="_blank"
              className="text-white"
            >
              <LogoTwitter />
            </Link>
            <Link
              to={"https://instagram.com/christyzer.ofc"}
              target="_blank"
              className="text-white"
            >
              <LogoIG />
            </Link>
            <Link
              to={"https://www.tiktok.com/@christyzer.official"}
              target="_blank"
              className="text-white"
            >
              <LogoTiktok />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
