import React from 'react'
import {container, Row, Col, Container} from 'react-bootstrap'
const Footer = () => {
    const currentYear = new Date().getFullYear()
  return (
    <footer>
        <Container>
            <Row>
                <Col className="text-center py-3">
                <p> &copy; {currentYear} FTN Skriptarnica. Sva prava zadrzana.</p>
                </Col>
            </Row>
        </Container>
    </footer>
  )
}

export default Footer
