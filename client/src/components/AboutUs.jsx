import React from "react";
import image from "../images/aboutimg.jpg";

const AboutUs = () => {
  return (
    <>
      <section className="container">
        <h2 className="page-heading about-heading">About Us</h2>
        <div className="about">
          <div className="hero-img">
            <img
              src={image}
              alt="hero"
            />
          </div>
          <div className="hero-content">
            <p>
              Riara-Clinic makes healthcare easy by connecting patients with doctors for quick appointment scheduling. We provide a smooth and secure experience for both patients and medical professionals. Our goal is to make healthcare accessible, reliable, and hassle-free. Your health is our priority. 

            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
