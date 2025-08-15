// src/Projects/Projects.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const projectData = [
  {
    id: 1,
    title: " Cyber Security ",
    description: " To Make Our Security  ",
    image: "/Images/pinterest1.jfif"
  },
  {
    id: 2,
    title: " Mobile Application",
    description: " To Make Our Application ",
    image: "/Images/pinterest2.jfif"
  },
  {
    id: 3,
    title: "Control System ",
    description: "To Have More Control on Our Company",
    image: "/Images/pinterest7.jfif"
  }
];

const Projects = () => {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">My Projects</h2>
      <Row>
        {projectData.map((project) => (
          <Col key={project.id} md={4} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={project.image}
                alt={project.title}
              />
              <Card.Body>
                <Card.Title>{project.title}</Card.Title>
                <Card.Text>{project.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Projects;
