import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const PetList = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get('http://localhost:8081/api/pets');
        setPets(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching pets:', error);
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  const filteredPets = filter === 'all' 
    ? pets 
    : pets.filter(pet => pet.type.toLowerCase() === filter);

  return (
    <Container>
      <h1 className="text-center mb-4">Adopt a Pet</h1>
      <p className="text-center mb-4">
        Are you looking forward to give a pet its forever home? Your perfect furry companion is waiting for you with us.
      </p>

      <Row className="mb-4">
        <Col md={6} className="mx-auto">
          <Form.Group>
            <Form.Label>Filter by Pet Type</Form.Label>
            <Form.Select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Pets</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
              <option value="other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <p>Loading pets...</p>
        </div>
      ) : (
        <Row>
          {filteredPets.length > 0 ? (
            filteredPets.map(pet => (
              <Col key={pet.id} md={4} className="mb-4">
                <Card className="pet-card h-100">
                  <Card.Img 
                    variant="top" 
                    src={pet.imageUrls && pet.imageUrls.length > 0 ? pet.imageUrls[0] : 'https://via.placeholder.com/300x200?text=No+Image'} 
                    alt={pet.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <Card.Title>{pet.name}</Card.Title>
                    <Card.Text>
                      <strong>Breed:</strong> {pet.breed}<br />
                      <strong>Age:</strong> {pet.age} years<br />
                      <strong>Gender:</strong> {pet.gender}<br />
                      <strong>Status:</strong> <span className="text-success">{pet.status}</span>
                    </Card.Text>
                    <Link to={`/pets/${pet.id}`}>
                      <Button variant="primary" className="w-100">View Details</Button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <p className="text-center">No pets found matching your filter criteria.</p>
            </Col>
          )}
        </Row>
      )}
    </Container>
  );
};

export default PetList;