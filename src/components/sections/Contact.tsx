import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import GlitchTitle from '../GlitchTitle';
import './Contact.css';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1800);
  }, []);

  const validate = (name: string, value: string) => {
    let error = '';
    if (name === 'name' && !/^[a-zA-Z\s]{3,}$/.test(value)) {
      error = 'Name must be at least 3 characters and contain only letters.';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Please enter a valid email address.';
    }
    if (name === 'message' && value.length < 10) {
      error = 'Message must be at least 10 characters long.';
    }
    setErrors(prev => ({ ...prev, [name]: error }));
    return error === '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validate(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isNameValid = validate('name', formData.name);
    const isEmailValid = validate('email', formData.email);
    const isMessageValid = validate('message', formData.message);

    if (isNameValid && isEmailValid && isMessageValid) {
      setStatus('Sending...');
      try {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setStatus('Message Sent Successfully!');
        setFormData({ name: '', email: '', message: '' });
      } catch (err) {
        setStatus('Failed to send message.');
      }
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <Container>
        <GlitchTitle text={t('contact.title')} />
        
        {loading ? (
          <Row className="g-5">
            <Col lg={6}>
              <div className="contact-info glass-panel h-100">
                <Skeleton height={40} width="60%" baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                <Skeleton count={3} baseColor="#001f3f" highlightColor="#007BFF" className="mb-5" />
                <Skeleton height={60} count={3} baseColor="#001f3f" highlightColor="#007BFF" className="mb-3" />
              </div>
            </Col>
            <Col lg={6}>
              <div className="contact-form glass-panel h-100">
                <Skeleton height={50} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                <Skeleton height={50} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                <Skeleton height={150} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                <Skeleton height={50} baseColor="#001f3f" highlightColor="#007BFF" />
              </div>
            </Col>
          </Row>
        ) : (
          <Row className="g-5">
            <Col lg={6}>
              <div className="contact-info glass-panel h-100">
                <h3>Get in Touch</h3>
                <p className="text-secondary mb-5">We'd love to hear from you. Please fill out the form or contact us using the details below.</p>
                
                <div className="info-item">
                  <div className="icon-box"><FontAwesomeIcon icon={faMapMarkerAlt} /></div>
                  <div>
                    <h4>Address</h4>
                    <p className="text-secondary">123 Innovation Drive, Tech City, TC 10101</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="icon-box"><FontAwesomeIcon icon={faPhone} /></div>
                  <div>
                    <h4>Phone</h4>
                    <p className="text-secondary">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="icon-box"><FontAwesomeIcon icon={faEnvelope} /></div>
                  <div>
                    <h4>Email</h4>
                    <p className="text-secondary">hello@snaptech.com</p>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <Form className="contact-form glass-panel h-100" onSubmit={handleSubmit}>
                <Form.Group className="mb-4" controlId="name">
                  <Form.Label>{t('contact.name')}</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    isInvalid={!!errors.name}
                    placeholder="John Doe"
                    className="custom-input"
                  />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>
                
                <Form.Group className="mb-4" controlId="email">
                  <Form.Label>{t('contact.email')}</Form.Label>
                  <Form.Control 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                    placeholder="john@example.com"
                    className="custom-input"
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>
                
                <Form.Group className="mb-4" controlId="message">
                  <Form.Label>{t('contact.message')}</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={5}
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange}
                    isInvalid={!!errors.message}
                    placeholder="How can we help you?"
                    className="custom-input"
                  />
                  <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
                </Form.Group>
                
                <Button type="submit" variant="primary" className="btn-primary w-100 d-flex justify-content-center align-items-center gap-2" disabled={status === 'Sending...'}>
                  {status === 'Sending...' ? 'Sending...' : <>{t('contact.submit')} <FontAwesomeIcon icon={faPaperPlane} /></>}
                </Button>
                {status && status !== 'Sending...' && (
                  <p className={`status-msg mt-3 ${status.includes('Success') ? 'text-success' : 'text-danger'}`}>{status}</p>
                )}
              </Form>
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
};

export default Contact;
