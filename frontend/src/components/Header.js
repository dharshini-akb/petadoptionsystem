import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Pet Adoption System</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">HOME</Nav.Link>
            <Nav.Link as={Link} to="/pets">ADOPT A PET</Nav.Link>
            <Nav.Link as={Link} to="/donate">DONATE</Nav.Link>
            <Nav.Link as={Link} to="/blog">BLOG</Nav.Link>
            <Nav.Link as={Link} to="/then-and-now">THEN AND NOW</Nav.Link>
            <Nav.Link as={Link} to="/foster">WHAT YOU CAN DO?</Nav.Link>
            <Nav.Link as={Link} to="/contact">CONTACT</Nav.Link>
            {isLoggedIn ? (
              <Nav.Link onClick={handleLogout}>LOGOUT</Nav.Link>
            ) : (
              <Nav.Link as={Link} to="/login">LOGIN</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;