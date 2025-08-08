import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer: React.FC = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row>
          <Col md={6}>
            <h5>URL Shortener</h5>
            <p className="mb-0">
              A modern, fast, and reliable URL shortening service with detailed analytics.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} URL Shortener. Built with React & Bootstrap.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
