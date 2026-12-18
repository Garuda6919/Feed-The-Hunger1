
import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Building2,
  Phone,
  Package,
  MapPin,
  Truck,
  HeartHandshake,
  Users,
  HandHeart,
  ArrowRight,
  ClipboardList,
  CheckCircle2
} from 'lucide-react';
import { toast } from '../hooks/use-toast';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

const RequestPage = () => {
  const [formData, setFormData] = useState({
    organization: '',
    contact: '',
    foodType: '',
    quantity: '',
    location: '',
    deliveryType: 'Pickup',
    additionalInfo: ''
  });

  const [requests, setRequests] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(`${API_URL}/api/requests`);

        if (!response.ok) {
          throw new Error('Failed to fetch requests');
        }

        const data = await response.json();
        setRequests(data);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Unable to load food requests.',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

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

    if (!formData.organization.trim()) {
      newErrors.organization = 'Organization name is required';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact is required';
    } else if (!/^\d{10}$/.test(formData.contact)) {
      newErrors.contact = 'Contact must be 10 digits';
    }

    if (!formData.foodType.trim()) {
      newErrors.foodType = 'Food type is required';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Quantity is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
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

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('userToken');

      if (!token) {
        toast({
          title: 'Login Required',
          description: 'Please login to submit a food request.',
          variant: 'destructive'
        });

        window.location.href = '/login';
        return;
      }

      const response = await fetch(`${API_URL}/api/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.status === 401) {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userData');

        toast({
          title: 'Session Expired',
          description: 'Please login again.',
          variant: 'destructive'
        });

        window.location.href = '/login';
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail || 'Failed to submit request'
        );
      }

      const newRequest = await response.json();

      setRequests(prev => [newRequest, ...prev]);

      toast({
        title: 'Request Submitted Successfully!',
        description: 'Your food request has been saved.'
      });

      setFormData({
        organization: '',
        contact: '',
        foodType: '',
        quantity: '',
        location: '',
        deliveryType: 'Pickup',
        additionalInfo: ''
      });

      setErrors({});

    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: error.message || 'Unable to submit your request. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="request-page-v2">

      <section className="request-hero-v2">
        <div className="request-hero-bg-circle circle-one"></div>
        <div className="request-hero-bg-circle circle-two"></div>

        <div className="container request-hero-container">
          <div className="request-hero-content">
            <span className="request-eyebrow">
              <HeartHandshake size={16} />
              WE ARE HERE TO HELP
            </span>

            <h1>
              Every Meal Can
              <span> Make A Difference.</span>
            </h1>

            <p>
              If your organization supports people in need, request food
              assistance through our platform. Together, we can make sure
              no one goes hungry.
            </p>

            <a href="#request-form" className="request-hero-button">
              Request Food
              <ArrowRight size={18} />
            </a>

            <div className="request-hero-trust">
              <div className="request-trust-icon">
                <Users size={19} />
              </div>
              <div>
                <strong>Supporting Communities</strong>
                <span>Connecting food with people in need</span>
              </div>
            </div>
          </div>

          <div className="request-hero-visual">
            <div className="request-visual-main">
              <div className="request-visual-icon">
                <HandHeart size={76} strokeWidth={1.3} />
              </div>
              <h3>Help Starts Here</h3>
              <p>A simple request can bring hope to many lives.</p>
              <div className="request-visual-tag">
                <CheckCircle2 size={15} />
                Together We Care
              </div>
            </div>

            <div className="request-floating-card floating-top">
              <HeartHandshake size={21} />
              <span>Care & Share</span>
            </div>

            <div className="request-floating-card floating-bottom">
              <Package size={21} />
              <span>Food Support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="request-impact-strip">
        <div className="container request-impact-grid">
          <div className="request-impact-item">
            <div className="request-impact-icon">
              <Building2 size={23} />
            </div>
            <div>
              <strong>For Organizations</strong>
              <span>NGOs, orphanages and more</span>
            </div>
          </div>

          <div className="request-impact-item">
            <div className="request-impact-icon">
              <Package size={23} />
            </div>
            <div>
              <strong>Food Assistance</strong>
              <span>Request the food you need</span>
            </div>
          </div>

          <div className="request-impact-item">
            <div className="request-impact-icon">
              <Truck size={23} />
            </div>
            <div>
              <strong>Flexible Collection</strong>
              <span>Pickup or delivery options</span>
            </div>
          </div>
        </div>
      </section>

      <main className="container request-main-v2">
        <div className="request-section-heading">
          <span>LET'S CONNECT</span>
          <h2>Request Food Support</h2>
          <p>
            Share your organization's requirements. Our community can
            connect available food with those who need it.
          </p>
        </div>

        <div className="request-layout-v2">

          <section className="request-form-v2" id="request-form">
            <div className="request-form-heading">
              <div className="request-form-heading-icon">
                <ClipboardList size={25} />
              </div>
              <div>
                <h3>Food Request Form</h3>
                <p>Fill in your details below</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="request-form-section-title">
                <span>01</span>
                Organization Details
              </div>

              <div className="request-field">
                <Label htmlFor="organization">
                  <Building2 size={16} /> Organization Name *
                </Label>
                <Input
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="NGO, Orphanage, Old Age Home..."
                  className={errors.organization ? 'input-error' : ''}
                />
                {errors.organization && (
                  <span className="error-text">{errors.organization}</span>
                )}
              </div>

              <div className="request-field">
                <Label htmlFor="contact">
                  <Phone size={16} /> Contact Number *
                </Label>
                <Input
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  className={errors.contact ? 'input-error' : ''}
                />
                {errors.contact && (
                  <span className="error-text">{errors.contact}</span>
                )}
              </div>

              <div className="request-form-divider"></div>

              <div className="request-form-section-title">
                <span>02</span>
                Food Requirements
              </div>

              <div className="request-fields-row">
                <div className="request-field">
                  <Label htmlFor="foodType">
                    <Package size={16} /> Food Type *
                  </Label>
                  <Input
                    id="foodType"
                    name="foodType"
                    value={formData.foodType}
                    onChange={handleChange}
                    placeholder="Rice, Meals, Dal..."
                    className={errors.foodType ? 'input-error' : ''}
                  />
                  {errors.foodType && (
                    <span className="error-text">{errors.foodType}</span>
                  )}
                </div>

                <div className="request-field">
                  <Label htmlFor="quantity">
                    Quantity (Servings) *
                  </Label>
                  <Input
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 50 servings"
                    className={errors.quantity ? 'input-error' : ''}
                  />
                  {errors.quantity && (
                    <span className="error-text">{errors.quantity}</span>
                  )}
                </div>
              </div>

              <div className="request-field">
                <Label htmlFor="location">
                  <MapPin size={16} /> Organization Location *
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  className={errors.location ? 'input-error' : ''}
                />
                {errors.location && (
                  <span className="error-text">{errors.location}</span>
                )}
              </div>

              <div className="request-field">
                <Label htmlFor="deliveryType">
                  <Truck size={16} /> Collection Preference *
                </Label>
                <select
                  id="deliveryType"
                  name="deliveryType"
                  value={formData.deliveryType}
                  onChange={handleChange}
                  className="request-select-v2"
                >
                  <option value="Pickup">We will arrange pickup</option>
                  <option value="Delivery">We need delivery</option>
                </select>
              </div>

              <div className="request-field">
                <Label htmlFor="additionalInfo">
                  Additional Information
                  <span className="request-optional">(Optional)</span>
                </Label>
                <Textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  placeholder="Tell us about any special requirements..."
                  rows={4}
                />
              </div>

              <div className="request-submit-area">
                <Button
                  type="submit"
                  className="request-submit-button"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Food Request'}
                  {!isSubmitting && <ArrowRight size={18} />}
                </Button>
                <p>
                  <CheckCircle2 size={14} />
                  Your information will be saved securely.
                </p>
              </div>
            </form>
          </section>

          <aside className="request-sidebar-v2">
            <div className="request-help-card">
              <div className="request-help-icon">
                <HandHeart size={32} />
              </div>
              <h3>Every Request Matters</h3>
              <p>
                Your request helps connect surplus food with families,
                children and communities who need support.
              </p>
              <div className="request-help-points">
                <div>
                  <CheckCircle2 size={17} />
                  <span>Tell us what you need</span>
                </div>
                <div>
                  <CheckCircle2 size={17} />
                  <span>Choose your collection method</span>
                </div>
                <div>
                  <CheckCircle2 size={17} />
                  <span>Connect with food donors</span>
                </div>
              </div>
            </div>

            <div className="request-list-panel">
              <div className="request-list-heading">
                <div>
                  <span>COMMUNITY</span>
                  <h3>Pending Requests</h3>
                </div>
                <div className="request-count">
                  {requests.length}
                </div>
              </div>

              <div className="request-list-scroll">
                {loading ? (
                  <div className="request-empty-state">
                    <p>Loading requests...</p>
                  </div>
                ) : requests.length === 0 ? (
                  <div className="request-empty-state">
                    <Package size={34} />
                    <strong>No requests yet</strong>
                    <p>New food requests will appear here.</p>
                  </div>
                ) : (
                  requests.map((request) => (
                    <div className="request-list-card" key={request.id}>
                      <div className="request-list-card-top">
                        <div className="request-list-org-icon">
                          <Building2 size={19} />
                        </div>
                        <span className="request-type-badge-v2">
                          {request.deliveryType}
                        </span>
                      </div>

                      <h4>{request.organization}</h4>

                      <div className="request-list-detail">
                        <Package size={15} />
                        <span>{request.foodType}</span>
                      </div>

                      <div className="request-list-detail">
                        <Users size={15} />
                        <span>{request.quantity}</span>
                      </div>

                      <div className="request-list-detail">
                        <MapPin size={15} />
                        <span>{request.location}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>

        </div>
      </main>

      <section className="request-bottom-banner">
        <div className="container request-bottom-content">
          <div>
            <span>ONE COMMUNITY. ONE PURPOSE.</span>
            <h2>Let's Make Sure No One Goes Hungry.</h2>
            <p>Small acts of kindness can create a lasting impact.</p>
          </div>
          <HeartHandshake size={65} strokeWidth={1.3} />
        </div>
      </section>

    </div>
  );
};

export default RequestPage;
