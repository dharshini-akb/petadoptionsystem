import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Form } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PetDetails = () => {
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showAdoptForm, setShowAdoptForm] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await axios.get(`http://localhost:8081/api/pets/${id}`);
        setPet(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching pet details:', error);
        setError('Failed to load pet details. Please try again later.');
        setLoading(false);
      }
    };

    fetchPet();
  }, [id]);

  const handleAdoptSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await axios.post('http://localhost:8081/api/adoption-requests', {
        petId: id,
        userId: user.id,
        message,
        status: 'PENDING'
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      setShowAdoptForm(false);
      alert('Adoption request submitted successfully! Our team will contact you soon.');
    } catch (error) {
      console.error('Error submitting adoption request:', error);
      setError('Failed to submit adoption request. Please try again later.');
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <p>Loading pet details...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (!pet) {
    return (
      <Container className="py-5">
        <Alert variant="warning">Pet not found.</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col lg={6}>
          <div className="pet-images mb-4">
            {pet.imageUrls && pet.imageUrls.length > 0 ? (
              <img 
                src={pet.imageUrls[0]} 
                alt={pet.name} 
                className="img-fluid rounded"
                style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
              />
            ) : (
              <img 
                src="https://via.placeholder.com/600x400?text=No+Image" 
                alt="No image available" 
                className="img-fluid rounded"
              />
            )}
          </div>
          
          {pet.imageUrls && pet.imageUrls.length > 1 && (
            <Row>
              {pet.imageUrls.slice(1).map((url, index) => (
                <Col key={index} xs={4} className="mb-3">
                  <img 
                    src={url} 
                    alt={`${pet.name} ${index + 2}`} 
                    className="img-fluid rounded"
                    style={{ height: '100px', width: '100%', objectFit: 'cover' }}
                  />
                </Col>
              ))}
            </Row>
          )}
        </Col>
        
        <Col lg={6}>
          <h1>{pet.name}</h1>
          <p className="lead">{pet.breed} • {pet.age} years old • {pet.gender}</p>
          
          <Card className="mb-4">
            <Card.Body>
              <h5>About {pet.name}</h5>
              <p>{pet.description || 'No description available.'}</p>
              
              <Row className="mt-4">
                <Col xs={6}>
                  <p><strong>Type:</strong> {pet.type}</p>
                  <p><strong>Breed:</strong> {pet.breed}</p>
                </Col>
                <Col xs={6}>
                  <p><strong>Age:</strong> {pet.age} years</p>
                  <p><strong>Gender:</strong> {pet.gender}</p>
                </Col>
              </Row>
              
              <div className="mt-4">
                <p><strong>Status:</strong> <span className="text-success">{pet.status}</span></p>
              </div>
            </Card.Body>
          </Card>
          
          {pet.status === 'Available' && (
            <div className="adoption-actions">
              {!showAdoptForm ? (
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-100 mb-3"
                  onClick={() => setShowAdoptForm(true)}
                >
                  Adopt {pet.name}
                </Button>
              ) : (
                <Card>
                  <Card.Body>
                    <h5>Adoption Request</h5>
                    <Form onSubmit={handleAdoptSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label>Message (Why you want to adopt {pet.name})</Form.Label>
                        <Form.Control 
                          as="textarea" 
                          rows={3} 
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                        />
                      </Form.Group>
                      <div className="d-flex justify-content-between">
                        <Button variant="secondary" onClick={() => setShowAdoptForm(false)}>
                          Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                          Submit Request
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              )}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default PetDetails;