import React from "react";
import { HashLink } from "react-router-hash-link";
import { NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./navbar.css";

const NavBar = () => {
  return (
    <Navbar expand="lg" bg="dark" className="custom-navbar">
      <Container className="d-flex justify-content-between align-items-center">
        <NavLink to="/">
          <img
            src="\Images\ChatGPT Image Aug 10, 2025, 04_37_54 AM.png"
            alt="logo"
            className="navbar-logo"
          />
        </NavLink>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* اللينكات على اليمين */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="navlinks ms-auto">
            <HashLink to="/#latest">Latest Builds</HashLink>
            <HashLink to="/#process">Process</HashLink>
            <HashLink to="/#contact">Services</HashLink>
            <HashLink to="/#contact">Contact Us</HashLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
