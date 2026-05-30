import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const Donate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    amount: '',
    paymentMethod: 'creditCard',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Create donation object
      const donationData = {
        userId: user.id || null,
        userName: formData.name,
        amount: parseFloat(formData.amount),
        paymentMethod: formData.paymentMethod,
        transactionId: 'PENDING-' + Date.now(), // In a real app, this would come from payment gateway
        status: 'PENDING'
      };
      
      // Make API call
      await axios.post('http://localhost:8081/api/donations', donationData, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        amount: '',
        paymentMethod: 'creditCard',
        message: ''
      });
    } catch (err) {
      console.error('Error submitting donation:', err);
      setError('Failed to process your donation. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="text-center mb-4">Make a Donation</h1>
          <p className="text-center mb-5">
            Your generous donation helps us rescue, rehabilitate, and rehome pets in need.
            Every contribution makes a difference in the lives of these animals.
          </p>
          
          {success && (
            <Alert variant="success" className="mb-4">
              Thank you for your generous donation! Your support helps us continue our mission to help animals in need.
            </Alert>
          )}
          
          {error && (
            <Alert variant="danger" className="mb-4">
              {error}
            </Alert>
          )}
          
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                
                <Form.Group className="mb-3">
                  <Form.Label>Donation Amount ($)</Form.Label>
                  <Form.Control
                    type="number"
                    name="amount"
                    min="1"
                    step="0.01"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                
                <Form.Group className="mb-3">
                  <Form.Label>Payment Method</Form.Label>
                  <Form.Select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    required
                  >
                    <option value="creditCard">Credit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="bankTransfer">Bank Transfer</option>
                  </Form.Select>
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <Form.Label>Message (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </Form.Group>
                
                <div className="d-grid">
                  <Button 
                    variant="primary" 
                    type="submit" 
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Donate Now'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
          
          <div className="text-center mt-4">
            <h5>Other Ways to Help</h5>
            <p>
              Besides monetary donations, you can also help by donating supplies, 
              volunteering your time, or fostering animals in need.
            </p>
            <div className="d-flex justify-content-center gap-2">
              <Button variant="outline-secondary" href="/contact">Contact Us</Button>
              <Button variant="outline-secondary" href="/volunteer">Volunteer</Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Donate;