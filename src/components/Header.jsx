import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#ff3e3e' : '#ffffff',
    textDecoration: 'none',
    margin: '0 15px',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'color 0.3s'
  });

  return (
    <Navbar expand="lg" style={{ backgroundColor: '#16161a', borderBottom: '1px solid #2a2a35' }} variant="dark" sticky="top">
      <Container fluid style={{ padding: '0 40px' }}>
        <Navbar.Brand as={Link} to="/" style={{ fontWeight: 'bold', fontSize: '22px', color: '#ffffff' }}>
          NK <span style={{ color: '#ff3e3e' }}>MOTORS</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto text-center my-2 my-lg-0">
            <NavLink to="/" style={linkStyle}>Početna</NavLink>
            <NavLink to="/katalog" style={linkStyle}>Ponuda vozila</NavLink>
            <NavLink to="/kontakt" style={linkStyle}>Kontakt</NavLink>
          </Nav>

          <Nav className="ms-auto text-center">
            <button style={{
              backgroundColor: '#0d6efd',
              color: '#ffffff',
              border: 'none',
              padding: '8px 20px',
              borderRadius: '20px',
              fontWeight: '500',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              Prijavi se
            </button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;