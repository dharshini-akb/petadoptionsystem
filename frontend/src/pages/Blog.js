import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Tips for New Pet Owners',
      date: 'October 5, 2025',
      summary: 'Bringing a new pet home is exciting! Here are some essential tips to help you and your new companion adjust.',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.'
    },
    {
      id: 2,
      title: 'The Benefits of Adopting Senior Pets',
      date: 'September 28, 2025',
      summary: 'Senior pets often get overlooked in shelters, but they can make wonderful companions. Learn about the benefits of adopting older animals.',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.'
    },
    {
      id: 3,
      title: 'How to Prepare Your Home for a New Pet',
      date: 'September 15, 2025',
      summary: 'Before bringing your new pet home, make sure your living space is safe and welcoming. Here\'s a checklist to help you prepare.',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.'
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Pet Adoption Blog</h1>
      <Row>
        {blogPosts.map(post => (
          <Col md={12} key={post.id} className="mb-4">
            <Card className="blog-post">
              <Card.Body>
                <Card.Title>{post.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{post.date}</Card.Subtitle>
                <Card.Text>{post.summary}</Card.Text>
                <Card.Text>{post.content}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Blog;