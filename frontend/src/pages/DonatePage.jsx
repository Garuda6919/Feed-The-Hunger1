
import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Calendar,
  MapPin,
  Clock,
  User,
  Phone,
  Package,
  Heart,
  Utensils,
  ArrowRight,
  HandHeart,
  Building2,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { toast } from '../hooks/use-toast';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

const DonatePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    contact: '',
    foodDetails: '',
    location: '',
    date: '',
    time: '',
    image: null
  });

  const [donations, setDonations] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const response = await fetch(`${API_URL}/api/donations`);

      if (!response.ok) {
        throw new Error('Failed to fetch donations');
      }

      const data = await response.json();
      setDonations(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Unable to load donations from server.',
        variant: 'destructive'
      });
    }
  };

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > 5000000) {
        setErrors(prev => ({
          ...prev,
          image: 'File size should be less than 5MB'
        }));
        return;
      }

      setFormData(prev => ({ ...prev, image: file }));
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact is required';
    } else if (!/^\d{10}$/.test(formData.contact)) {
      newErrors.contact = 'Contact must be 10 digits';
    }

    if (!formData.foodDetails.trim()) {
      newErrors.foodDetails = 'Food details are required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Pickup location is required';
    }

    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';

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

    setLoading(true);

    try {
      const token = localStorage.getItem('userToken');

      if (!token) {
        throw new Error('Please login to submit a donation.');
      }

      const newDonation = {
        name: formData.name,
        organization: formData.organization || 'Individual',
        contact: formData.contact,
        foodDetails: formData.foodDetails,
        location: formData.location,
        date: formData.date,
        time: formData.time
      };

      const response = await fetch(`${API_URL}/api/donations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newDonation)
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
        throw new Error('Failed to submit donation');
      }

      const savedDonation = await response.json();

      setDonations(prev => [savedDonation, ...prev]);

      toast({
        title: 'Thank You for Your Donation!',
        description: 'Your food donation has been registered successfully.'
      });

      setFormData({
        name: '',
        organization: '',
        contact: '',
        foodDetails: '',
        location: '',
        date: '',
        time: '',
        image: null
      });

      const imageInput = document.getElementById('image');
      if (imageInput) imageInput.value = '';

    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: error.message || 'Unable to save donation. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="donate-page-v2">

      <section className="donate-hero-v2">
        <div className="donate-hero-glow glow-one"></div>
        <div className="donate-hero-glow glow-two"></div>

        <div className="container donate-hero-content">
          <div className="donate-hero-text">
            <span className="donate-eyebrow">
              <Sparkles size={15} />
              MAKE EVERY MEAL MATTER
            </span>

            <h1>
              Share Food.
              <br />
              <span>Spread Hope.</span>
            </h1>

            <p>
              Your extra food can become someone's happiness.
              Join our community and help us build a world
              where nobody sleeps hungry.
            </p>

            <a href="#donation-form" className="donate-hero-button">
              Donate Food <ArrowRight size={18} />
            </a>

            <div className="donate-hero-note">
              <Heart size={17} fill="currentColor" />
              Small acts of kindness create big changes.
            </div>
          </div>

          <div className="donate-hero-visual">
            <div className="donate-visual-circle">
              <div className="donate-food-icon">
                <Utensils size={66} />
              </div>
              <div className="floating-heart">
                <Heart size={25} fill="currentColor" />
              </div>
              <div className="floating-leaf">✦</div>
              <div className="donate-visual-caption">
                <strong>Give with love</strong>
                <span>Feed with kindness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="donate-impact-strip">
        <div className="container donate-impact-inner">
          <div className="impact-message">
            <HandHeart size={27} />
            <div>
              <strong>Be someone's reason to smile</strong>
              <span>Every donation brings us one step closer to zero hunger.</span>
            </div>
          </div>

          <div className="impact-mini">
            <Heart size={20} />
            <span>Donate with love</span>
          </div>

          <div className="impact-mini">
            <Utensils size={20} />
            <span>Reduce food waste</span>
          </div>
        </div>
      </section>

      <section className="container donate-main-v2">

        <div className="donate-section-heading">
          <span>YOUR KINDNESS STARTS HERE</span>
          <h2>Turn Surplus Into <em>Smiles</em></h2>
          <p>Fill in the details below and let your food reach someone who needs it.</p>
        </div>

        <div className="donate-layout-v2">

          <Card className="donate-form-v2" id="donation-form">
            <CardContent className="donate-form-inner">

              <div className="donate-form-heading">
                <div className="donate-form-icon">
                  <HandHeart size={25} />
                </div>
                <div>
                  <h3>Donation Details</h3>
                  <p>Tell us about the food you want to share.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="donate-form-section-title">
                  <span>01</span>
                  <h4>Donor Information</h4>
                </div>

                <div className="donate-fields-grid">

                  <div className="form-group">
                    <Label htmlFor="name"><User size={15} /> Full Name *</Label>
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

                  <div className="form-group">
                    <Label htmlFor="organization"><Building2 size={15} /> Organization</Label>
                    <Input
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Restaurant / Hotel / Individual"
                    />
                  </div>

                  <div className="form-group full-width">
                    <Label htmlFor="contact"><Phone size={15} /> Mobile Number *</Label>
                    <Input
                      id="contact"
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      placeholder="Enter 10-digit mobile number"
                      maxLength="10"
                      className={errors.contact ? 'input-error' : ''}
                    />
                    {errors.contact && <span className="error-text">{errors.contact}</span>}
                  </div>

                </div>

                <div className="donate-form-divider"></div>

                <div className="donate-form-section-title">
                  <span>02</span>
                  <h4>Food Information</h4>
                </div>

                <div className="form-group">
                  <Label htmlFor="foodDetails"><Package size={15} /> Food Description *</Label>
                  <Textarea
                    id="foodDetails"
                    name="foodDetails"
                    value={formData.foodDetails}
                    onChange={handleChange}
                    placeholder="Food type, quantity, servings and other important details..."
                    rows={4}
                    className={errors.foodDetails ? 'input-error' : ''}
                  />
                  {errors.foodDetails && <span className="error-text">{errors.foodDetails}</span>}
                </div>

                <div className="form-group">
                  <Label htmlFor="location"><MapPin size={15} /> Pickup Address *</Label>
                  <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter complete pickup address"
                    className={errors.location ? 'input-error' : ''}
                  />
                  {errors.location && <span className="error-text">{errors.location}</span>}
                </div>

                <div className="donate-form-divider"></div>

                <div className="donate-form-section-title">
                  <span>03</span>
                  <h4>Pickup Schedule</h4>
                </div>

                <div className="donate-fields-grid">

                  <div className="form-group">
                    <Label htmlFor="date"><Calendar size={15} /> Pickup Date *</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={errors.date ? 'input-error' : ''}
                    />
                    {errors.date && <span className="error-text">{errors.date}</span>}
                  </div>

                  <div className="form-group">
                    <Label htmlFor="time"><Clock size={15} /> Pickup Time *</Label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={errors.time ? 'input-error' : ''}
                    />
                    {errors.time && <span className="error-text">{errors.time}</span>}
                  </div>

                </div>

                <div className="donate-form-divider"></div>

                <div className="form-group donate-upload-group">
                  <Label htmlFor="image">Food Image (Optional)</Label>
                  <div className="donate-upload-box">
                    <Input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className={errors.image ? 'input-error' : ''}
                    />
                    <span>Choose an image of the food (Max 5MB)</span>
                  </div>
                  {errors.image && <span className="error-text">{errors.image}</span>}
                </div>

                <div className="donate-submit-area">
                  <Button
                    type="submit"
                    className="donate-submit-v2"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Submitting Donation...' : 'Share My Food'}
                    {!loading && <ArrowRight size={19} />}
                  </Button>

                  <p>
                    <CheckCircle2 size={15} />
                    Your donation details will be registered securely.
                  </p>
                </div>

              </form>
            </CardContent>
          </Card>

          <aside className="donate-sidebar-v2">

            <div className="donate-side-message">
              <div className="donate-side-icon">
                <Heart size={27} fill="currentColor" />
              </div>
              <h3>Food is meant to be shared, not wasted.</h3>
              <p>
                A little food from you can make a big difference
                in someone else's life.
              </p>
              <div className="donate-side-decoration">“</div>
            </div>

            <div className="donations-list-v2">
              <div className="donations-list-heading">
                <div>
                  <span>COMMUNITY CONTRIBUTIONS</span>
                  <h3>Recent Donations</h3>
                </div>
                <span className="donation-count">{donations.length}</span>
              </div>

              <div className="donations-scroll-v2">
                {donations.length === 0 ? (
                  <div className="donations-empty">
                    <Package size={35} />
                    <h4>No donations yet</h4>
                    <p>Be the first person to share food!</p>
                  </div>
                ) : (
                  donations.map((donation) => (
                    <Card key={donation.id} className="donation-card-v2">
                      <CardContent className="donation-content-v2">

                        <div className="donation-card-top">
                          <div className="donation-avatar">
                            <User size={19} />
                          </div>
                          <div>
                            <h4>{donation.name}</h4>
                            <span>{donation.organization || 'Individual'}</span>
                          </div>
                          <Heart size={18} className="donation-card-heart" />
                        </div>

                        <p className="donation-food-v2">{donation.foodDetails}</p>

                        <div className="donation-details-v2">
                          <div>
                            <MapPin size={14} />
                            <span>{donation.location}</span>
                          </div>
                          <div>
                            <Calendar size={14} />
                            <span>{donation.date}</span>
                          </div>
                          <div>
                            <Clock size={14} />
                            <span>{donation.time}</span>
                          </div>
                        </div>

                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>

          </aside>
        </div>
      </section>

      <section className="donate-bottom-banner">
        <div className="container donate-bottom-inner">
          <div>
            <span>TOGETHER, WE CAN MAKE A DIFFERENCE</span>
            <h2>Let's make hunger a thing of the past.</h2>
            <p>Your one donation can bring hope to many lives.</p>
          </div>
          <Heart size={65} />
        </div>
      </section>

    </div>
  );
};

export default DonatePage;
