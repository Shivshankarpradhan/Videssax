import React, { useEffect, useRef } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";

export default function LandingPage() {
  const pageRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".navHeader", { y: -50, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(".navList p, .navList div", { y: -20, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" });
      gsap.from(".left h2", { x: -50, opacity: 0, duration: 1, delay: 0.3 });
      gsap.from(".left p", { x: -50, opacity: 0, duration: 1, delay: 0.5 });
      gsap.from(".cta-btn", { scale: 0.8, opacity:0.8,duration: 0.8, delay: 0.7, ease: "back.out(1.7)" });
      gsap.from(".right img", { x: 50, opacity: 0, duration: 1, delay: 0.5 });
    }, pageRef);

    return () => ctx.revert(); // cleanup
  }, []);

const router =  useNavigate();

  return (
    <div className="LandingPageContainer" ref={pageRef}>
      <nav>
        <div className="navHeader">
          <h2>VIDESSAX Connect</h2>
        </div>
        <div className="navList">
          <p onClick={() => {
            router("/aldkf")
          }}>Join as guest</p>
          <p onClick={()=>{router("/Auth")}}>Register</p>
          <div onClick={()=>{router("/Auth")}} role="button">
            <p>LogIn</p>
          </div>
        </div>
      </nav>

      <div className="LandingMainpage">
        <div className="left">
          <h2>
            <span className="highlight">Virtual</span> bridge to anyone, <br /> anywhere.
          </h2>
          <p>Cover a distance by Videssax Connect</p>
          <div role="button" className="cta-btn">
            <Link to="/Auth" style={{ textDecoration: "none", color: "white" }}>
              Get Started
            </Link>
          </div>
        </div>
        <div className="right">
          <img src="/mobile (1).png" alt="Mobile App" />
        </div>
      </div>
    </div>
  );
}
