import React, { useState, useEffect } from "react";
import logo from "../src/assets/logo.png";
import Bars from "../src/assets/bars.png";
import { Link } from "react-scroll";

const Header = () => {
  const [mobile, setMobile] = useState(window.innerWidth <= 768);
  const [menu, setmenu] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isMobileSize = window.innerWidth <= 768;
      setMobile(isMobileSize);
      if (!isMobileSize) {
        setmenu(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="header" id="home">
      <img src={logo} alt="Logo" className="logo" />
      {mobile && (
        <div
          onClick={() => setmenu(!menu)}
          className="mm"
          style={{
            padding: "5px",
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 1002
          }}
        >
          {menu ? (
            <span style={{ fontSize: "28px", color: "var(--orange)", padding: "0 5px", fontWeight: "bold", lineHeight: "30px" }}>
              &times;
            </span>
          ) : (
            <img style={{ height: "30px", width: "30px" }} src={Bars} alt="Menu" />
          )}
        </div>
      )}
      {(!mobile || menu) && (
        <ul className="header-menu">
          <li>
            <Link onClick={() => setmenu(false)} to="home" span={true} smooth={true}>
              Home
            </Link>
          </li>
          <li>
            <Link onClick={() => setmenu(false)} to="programs" span={true} smooth={true}>
              Program
            </Link>
          </li>
          <li>
            <Link onClick={() => setmenu(false)} to="reasons" span={true} smooth={true}>
              Why us
            </Link>
          </li>
          <li>
            <Link onClick={() => setmenu(false)} to="plans" span={true} smooth={true}>
              Plans
            </Link>
          </li>
          <li>
            <Link onClick={() => setmenu(false)} to="testimonials" span={true} smooth={true}>
              Testimonials
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Header;