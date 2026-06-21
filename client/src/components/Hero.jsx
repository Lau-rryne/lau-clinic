import React from "react";
import image from "../images/heroimg.jpg";
import "../styles/hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Your Health, <br />
          Our Responsibility
        </h1>
        <p>
          

Welcome to Riara University Clinic Booking System—your seamless gateway to efficient and hassle-free healthcare appointments. Whether you need a routine check-up, specialized care, or urgent medical attention, our system allows students, faculty, and staff to book consultations with university healthcare professionals quickly and securely. Stay informed about available services, manage appointments effortlessly, and prioritize your well-being with our intuitive platform.

        </p>
      </div>
      <div className="hero-img">
        <img
          src={image}
          alt="hero"
        />
      </div>
    </section>
  );
};

export default Hero;
