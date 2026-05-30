import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import axios from 'axios';

const ThenAndNow = () => {
  const [successStories, setSuccessStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSuccessStories = async () => {
      try {
        // Fetch pets that have before/after images
        const response = await axios.get('http://localhost:8081/api/pets');
        const petsWithBeforeAfter = response.data.filter(
          pet => pet.beforeAfterImageUrls && pet.beforeAfterImageUrls.length >= 2
        );
        setSuccessStories(petsWithBeforeAfter);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching success stories:', err);
        setError('Failed to load success stories. Please try again later.');
        setLoading(false);
      }
    };

    fetchSuccessStories();
  }, []);

  // For demo purposes, if no real data is available
  const demoSuccessStories = [
    {
      id: 'demo1',
      name: 'Max',
      description: "Max was found abandoned and malnourished. After months of care and love, he's now a healthy, happy dog with a forever home.",
      beforeAfterImageUrls: [
        "https://via.placeholder.com/500x350?text=Before:+Rescue+Condition",
        "https://via.placeholder.com/500x350?text=After:+Healthy+and+Happy"
      ]
    },
    {
      id: 'demo2',
      name: 'Bella',
      description: "Bella was rescued from a hoarding situation. She was scared and untrusting. Now she's thriving with her new family.",
      beforeAfterImageUrls: [
        'https://via.placeholder.com/500x350?text=Before:+Scared+and+Untrusting',
        'https://via.placeholder.com/500x350?text=After:+Confident+and+Loved'
      ]
    },
    {
      id: 'demo3',
      name: 'Charlie',
      description: "Charlie was found with a severe injury. After surgery and rehabilitation, he made a full recovery and found his forever home.",
      beforeAfterImageUrls: [
        'https://via.placeholder.com/500x350?text=Before:+Injured',
        'https://via.placeholder.com/500x350?text=After:+Fully+Recovered'
      ]
    }
  ];

  const displayStories = successStories.length > 0 ? successStories : demoSuccessStories;

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <p>Loading success stories...</p>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-2">Then and Now</h1>
      <p className="text-center mb-5">
        See the amazing transformations of our rescued pets. These before and after 
        stories showcase the impact of love, care, and a forever home.
      </p>

      {error && <p className="text-danger text-center mb-4">{error}</p>}

      {displayStories.map((story, index) => (
        <Card key={story.id} className="mb-5 border-0 shadow-sm">
          <Row className={`g-0 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
            <Col md={6} className="then-now-images">
              <div className="position-relative">
                <div className="before-after-container">
                  <div className="before-image">
                    <img 
                      src={story.beforeAfterImageUrls[0]} 
                      alt={`${story.name} before`} 
                      className="img-fluid rounded-start"
                    />
                    <div className="image-label">BEFORE</div>
                  </div>
                  <div className="after-image">
                    <img 
                      src={story.beforeAfterImageUrls[1]} 
                      alt={`${story.name} after`} 
                      className="img-fluid rounded-end"
                    />
                    <div className="image-label">AFTER</div>
                  </div>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <Card.Body className="d-flex flex-column justify-content-center h-100 p-4 p-md-5">
                <h3 className="card-title mb-3">{story.name}'s Story</h3>
                <Card.Text>
                  {story.description}
                </Card.Text>
                {story.adoptionDate && (
                  <p className="mt-3 mb-0">
                    <strong>Adopted:</strong> {new Date(story.adoptionDate).toLocaleDateString()}
                  </p>
                )}
              </Card.Body>
            </Col>
          </Row>
        </Card>
      ))}

      <div className="text-center mt-5">
        <h3>Want to create your own success story?</h3>
        <p className="mb-4">
          Consider adopting one of our pets in need or supporting our mission through donations.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <a href="/pets" className="btn btn-primary">Adopt a Pet</a>
          <a href="/donate" className="btn btn-outline-primary">Make a Donation</a>
        </div>
      </div>
    </Container>
  );
};

export default ThenAndNow;