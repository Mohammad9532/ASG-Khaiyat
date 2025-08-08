import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Logo from "./Logo";
import "./css/style.css";
import SubHeader from "./SubHeader";
import SubTitle from "./SubTitle";

const Header = () => {
  return (
    <header className="header">
      <Container>
        <Row className="header-style-nav">
          <Col className="col-4">
            <Logo />
          </Col>
          <Col className="header-col-2 col-8">
            <SubHeader />
          </Col>
        </Row>
      </Container>
      <SubTitle />
    </header>
  );
};

export default Header;
