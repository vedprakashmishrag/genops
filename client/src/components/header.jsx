import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Navbar
      bg="secondary"
      variant="secondary"
      expand="lg"
      className="mb-3 shadow p-3 mb-5 bg-body rounded"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          GenOps
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-3">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/add">
              Add Student
            </Nav.Link>
            <Nav.Link as={Link} to="/auth?mode=login">
              Login
            </Nav.Link>
            <Nav.Link as={Link} to="/auth?mode=register">
              Register
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
