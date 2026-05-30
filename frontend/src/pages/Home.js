import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <div className="hero-section bg-light py-5 mb-4">
        <Container>
          <h1>Welcome to Pet Adoption System</h1>
          <p className="lead">Find your perfect furry companion and give them a forever home</p>
          <Link to="/pets">
            <Button variant="primary" size="lg">Adopt Now</Button>
          </Link>
        </Container>
      </div>

      <Container>
        <Row className="mb-4">
          <Col>
            <h2 className="text-center mb-4">How You Can Help</h2>
          </Col>
        </Row>
        
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <i className="bi bi-heart-fill text-danger fs-1 mb-3"></i>
                <Card.Title>Adopt a Pet</Card.Title>
                <Card.Text>
                  Give a loving home to a pet in need. Browse our available pets and find your perfect match.
                </Card.Text>
                <Link to="/pets">
                  <Button variant="outline-primary">Find Pets</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <i className="bi bi-cash-coin text-success fs-1 mb-3"></i>
                <Card.Title>Donate</Card.Title>
                <Card.Text>
                  Your donations help us rescue and care for animals in need. Every contribution makes a difference.
                </Card.Text>
                <Link to="/donate">
                  <Button variant="outline-primary">Donate Now</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <i className="bi bi-house-heart fs-1 text-info mb-3"></i>
                <Card.Title>Foster</Card.Title>
                <Card.Text>
                  Temporarily open your home to a pet in need. Fostering saves lives and prepares pets for adoption.
                </Card.Text>
                <Link to="/foster">
                  <Button variant="outline-primary">Learn More</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <h2 className="text-center mb-4">Success Stories</h2>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card>
              <Row className="g-0">
                <Col md={6}>
                  <Card.Img 
                    src="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8cGV0JTIwYWRvcHRpb258ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60" 
                    alt="Dog adoption success story"
                    className="h-100"
                    style={{ objectFit: 'cover' }}
                  />
                </Col>
                <Col md={6}>
                  <Card.Body>
                    <Card.Title>Max's New Beginning</Card.Title>
                    <Card.Text>
                      Max was rescued from the streets and found his forever home with the Johnson family. Now he enjoys long walks and plenty of treats!
                    </Card.Text>
                    <Link to="/then-and-now">
                      <Button variant="outline-primary" size="sm">More Stories</Button>
                    </Link>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
          
          <Col md={6} className="mb-4">
            <Card>
              <Row className="g-0">
                <Col md={6}>
                  <Card.Img 
                    src="https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGNhdHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60" 
                    alt="Cat adoption success story"
                    className="h-100"
                    style={{ objectFit: 'cover' }}
                  />
                </Col>
                <Col md={6}>
                  <Card.Body>
                    <Card.Title>Luna's Transformation</Card.Title>
                    <Card.Text>
                      Luna was a shy kitten when she was rescued. Now she's the queen of her new home and loves to play with her toys.
                    </Card.Text>
                    <Link to="/then-and-now">
                      <Button variant="outline-primary" size="sm">More Stories</Button>
                    </Link>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Home;