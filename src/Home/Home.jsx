/* eslint-disable react/jsx-no-comment-textnodes */
import React, { useState, useEffect } from "react";
import NavBar from "../NavBar/NavBar";
import { Container, Row, Col } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";
import "./home.css";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Slider from "./Slider";
import WOW from "wowjs";
import "animate.css";
import Contact from "./Contact";
import Footer from "./Footer";
const Home = () => {
  return (
    <div>
      {/* start Banner */}

      <section className="bannar">
        <Container>
          <Row>
            <Col md={7} sm={12} className="bannartext wow slideInLeft">
              <h6>
                Web Design <span>//</span> Webflow Development <span>//</span>{" "}
                SEO{" "}
              </h6>
              <h2> Turn your website into a customer-acquistion engine.</h2>
              <h5>
                We build marketing websites that help you sell on autopilot.
              </h5>
              <HashLink to="/#contact">
                {" "}
                <button> Let's Talk </button>{" "}
              </HashLink>
            </Col>

            <Col md={5} sm={12}>
              <img src="\Images\office-7048049_1280.png" alt="" />
            </Col>
          </Row>
        </Container>
      </section>
      {/* end Banner */}
      {/* second section */}
      <section className="secondsection">
        <Container>
          <Row>
            <Col lg={6} md={6} sm={12}>
              <img
                className="secondimg"
                src="\Images\meeting-4386216_1280.png"
                alt=""
              />
            </Col>

            <Col lg={6} md={6} sm={12}>
              <HashLink to="/#contact">
                <button>The Dream</button>{" "}
              </HashLink>
              <h5>
                Imagine having your sales team on the job 24/7 interacting with
                an endless stream of ready-to-buy visitors.
              </h5>
            </Col>
          </Row>
        </Container>
      </section>
      {/* end second section */}

      <section className="homesec3" id="latest">
        <Container>
          <div className="homesec3-header">
            <h1>Latest builds.</h1>
            <Link to="/Projects" className="view-link">
              {" "}
              View Projects{" "}
            </Link>
          </div>
        </Container>

        <Container>
          <Slider />
        </Container>
      </section>

      <div>
        <Contact />
      </div>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Home;
