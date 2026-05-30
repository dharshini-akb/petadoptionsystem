import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

const Foster = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    experience: '',
    petPreference: '',
    homeType: '',
    additionalInfo: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      setError('Please fill out all required fields');
      return;
    }
    
    // In a real application, you would send this data to your backend
    console.log('Foster application submitted:', formData);
    
    // Show success message
    setSubmitted(true);
    setError('');
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Become a Foster Parent</h1>
      
      <Row className="mb-5">
        <Col md={6}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Why Foster?</Card.Title>
              <Card.Text>
                Fostering saves lives by providing temporary homes for pets until they find their forever families.
                As a foster parent, you'll help animals recover from trauma, gain confidence, and prepare for adoption.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>What's Required?</Card.Title>
              <Card.Text>
                <ul>
                  <li>A safe, loving home environment</li>
                  <li>Time to care for and socialize the animal</li>
                  <li>Transportation to vet appointments</li>
                  <li>Regular updates on the animal's progress</li>
                </ul>
                We provide food, supplies, and medical care!
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <h2 className="text-center mb-4">Foster Application</h2>
      
      {submitted && (
        <Alert variant="success" className="mb-4">
          Thank you for your interest in fostering! We'll review your application and contact you soon.
        </Alert>
      )}
      
      {error && (
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
      )}
      
      {!submitted && (
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number *</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Address *</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Form.Group className="mb-3">
            <Form.Label>Previous Pet Experience</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            />
          </Form.Group>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Pet Preference</Form.Label>
                <Form.Select
                  name="petPreference"
                  value={formData.petPreference}
                  onChange={handleChange}
                >
                  <option value="">Select...</option>
                  <option value="dogs">Dogs</option>
                  <option value="cats">Cats</option>
                  <option value="both">Both</option>
                  <option value="other">Other Small Animals</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Home Type</Form.Label>
                <Form.Select
                  name="homeType"
                  value={formData.homeType}
                  onChange={handleChange}
                >
                  <option value="">Select...</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                  <option value="other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          
          <Form.Group className="mb-3">
            <Form.Label>Additional Information</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
            />
          </Form.Group>
          
          <Button variant="primary" type="submit" className="w-100">
            Submit Application
          </Button>
        </Form>
      )}
    </Container>
  );
};

export default Foster;