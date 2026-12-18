
import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  MessageCircle,
  ArrowRight,
  Clock,
  HeartHandshake
} from 'lucide-react';
import { toast } from '../hooks/use-toast';
import { teamMembers } from '../mockData';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fill all required fields correctly.',
        variant: 'destructive'
      });
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to send message');
      }

      await response.json();

      toast({
        title: 'Message Sent Successfully!',
        description: "Thank you for contacting us. We'll get back to you soon."
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });

      setErrors({});

    } catch (error) {
      console.error('Contact form error:', error);

      toast({
        title: 'Message Not Sent',
        description: error.message || 'Unable to send your message. Please try again.',
        variant: 'destructive'
      });

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-v2">

      <section className="contact-hero">
        <div className="contact-hero-circle contact-circle-one"></div>
        <div className="contact-hero-circle contact-circle-two"></div>

        <div className="container contact-hero-content">
          <span className="contact-eyebrow">
            <MessageCircle size={16} /> WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>

          <p>
            Have a question, an idea or want to work together?
            Our team is here to help you make a difference.
          </p>

          <div className="contact-hero-note">
            <HeartHandshake size={20} />
            Together, we can make every meal count.
          </div>
        </div>
      </section>

      <section className="container contact-main-section">
        <div className="contact-section-heading">
          <span>GET IN TOUCH</span>
          <h2>How Can We Help You?</h2>
          <p>Send us a message and let us know how we can support you.</p>
        </div>

        <div className="contact-main-grid">

          <Card className="contact-form-v2">
            <CardHeader className="contact-form-header">
              <div className="contact-form-icon">
                <Send size={24} />
              </div>
              <CardTitle>Send Us a Message</CardTitle>
              <p>Fill in the details below. All fields are required.</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="contact-form-v2-body">

                <div className="contact-field">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="contact-field-row">
                  <div className="contact-field">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="contact-field">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit number"
                      maxLength="10"
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="contact-field">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    className={errors.subject ? 'input-error' : ''}
                  />
                  {errors.subject && <span className="error-text">{errors.subject}</span>}
                </div>

                <div className="contact-field">
                  <Label htmlFor="message">Your Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={6}
                    className={errors.message ? 'input-error' : ''}
                  />
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <Button
                  type="submit"
                  className="contact-submit-v2"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <ArrowRight size={18} />
                </Button>

              </form>
            </CardContent>
          </Card>

          <div className="contact-side-column">

            <Card className="contact-info-v2">
              <CardHeader>
                <span className="contact-side-label">CONTACT DETAILS</span>
                <CardTitle>Let's Connect</CardTitle>
                <p>Reach out to us through any of these channels.</p>
              </CardHeader>

              <CardContent className="contact-info-v2-content">

                <div className="contact-info-v2-item">
                  <div className="contact-info-v2-icon">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <span>OUR LOCATION</span>
                    <p>Narasaraopet Engineering College</p>
                  </div>
                </div>

                <div className="contact-info-v2-item">
                  <div className="contact-info-v2-icon">
                    <Mail size={22} />
                  </div>
                  <div>
                    <span>EMAIL ADDRESS</span>
                    <a href={`mailto:${teamMembers[0].email}`}>
                      {teamMembers[0].email}
                    </a>
                  </div>
                </div>

                <div className="contact-info-v2-item">
                  <div className="contact-info-v2-icon">
                    <Phone size={22} />
                  </div>
                  <div>
                    <span>PHONE NUMBER</span>
                    <a href={`tel:${teamMembers[0].phone}`}>
                      {teamMembers[0].phone}
                    </a>
                  </div>
                </div>

                <div className="contact-response-note">
                  <Clock size={18} />
                  <p>We appreciate your interest and look forward to connecting with you.</p>
                </div>

              </CardContent>
            </Card>

            <Card className="contact-social-v2">
              <CardHeader>
                <CardTitle>Meet Our Team</CardTitle>
                <p>Connect with the people behind Feed The Hunger.</p>
              </CardHeader>

              <CardContent>
                <div className="contact-team-list">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="contact-team-member">
                      <div className="contact-team-avatar">
                        {member.name.charAt(0)}
                      </div>

                      <div className="contact-team-details">
                        <strong>{member.name}</strong>
                        <div className="contact-team-socials">
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                          >
                            <Linkedin size={17} />
                          </a>
                          <a
                            href={member.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                          >
                            <Github size={17} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      <section className="contact-bottom-banner">
        <div className="container contact-bottom-content">
          <div>
            <HeartHandshake size={34} />
            <h2>Good Food Deserves a Good Purpose.</h2>
            <p>Be part of a community that believes no meal should go to waste.</p>
          </div>
          <Button asChild size="lg">
            <a href="/donate">Make a Donation <ArrowRight size={17} /></a>
          </Button>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
