
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  ClipboardList,
  Utensils,
  Trash2,
  Pencil,
  Save,
  X,
  LogOut,
  Mail,
  Phone,
  User,
  Calendar,
  MessageSquare
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '../components/ui/card';

import { Button } from '../components/ui/button';
import { toast } from '../hooks/use-toast';

const API_URL =
  process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingDonation, setEditingDonation] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);

  const [donationForm, setDonationForm] = useState({});
  const [requestForm, setRequestForm] = useState({});

  const token = localStorage.getItem('userToken');

  const authHeaders = {
    'Authorization': `Bearer ${token}`
  };

  const handleUnauthorized = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('isAdminLoggedIn');

    toast({
      title: 'Access Denied',
      description: 'Please login with an admin account.',
      variant: 'destructive'
    });

    navigate('/admin-login', { replace: true });
  };

  useEffect(() => {
    let cancelled = false;

    const fetchDashboardData = async () => {
      if (!token) {
        handleUnauthorized();
        return;
      }

      try {
        // Verify admin role
        const profileResponse = await fetch(
          `${API_URL}/api/auth/me`,
          {
            headers: authHeaders
          }
        );

        if (profileResponse.status === 401) {
          handleUnauthorized();
          return;
        }

        if (!profileResponse.ok) {
          throw new Error('Unable to verify account');
        }

        const profile = await profileResponse.json();

        if (profile.role !== 'admin') {
          toast({
            title: 'Access Denied',
            description: 'Only administrators can access this dashboard.',
            variant: 'destructive'
          });

          navigate('/dashboard', { replace: true });
          return;
        }

        // Fetch dashboard data
        const [
          donationResponse,
          requestResponse,
          contactResponse
        ] = await Promise.all([
          fetch(`${API_URL}/api/donations`),
          fetch(`${API_URL}/api/requests`),
          fetch(`${API_URL}/api/contact`, {
            headers: authHeaders
          })
        ]);

        if (contactResponse.status === 401 ||
            contactResponse.status === 403) {
          handleUnauthorized();
          return;
        }

        if (
          !donationResponse.ok ||
          !requestResponse.ok ||
          !contactResponse.ok
        ) {
          throw new Error('Failed to fetch dashboard data');
        }

        const donationData = await donationResponse.json();
        const requestData = await requestResponse.json();
        const contactData = await contactResponse.json();

        if (!cancelled) {
          setDonations(donationData);
          setRequests(requestData);
          setContactMessages([...contactData].reverse());
        }

      } catch (error) {
        console.error('Dashboard error:', error);

        if (!cancelled) {
          toast({
            title: 'Error',
            description: 'Unable to load dashboard data.',
            variant: 'destructive'
          });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('isAdminLoggedIn');

    toast({
      title: 'Logged Out',
      description: 'Admin logged out successfully.'
    });

    navigate('/admin-login', { replace: true });
  };

  const startEditDonation = (donation) => {
    setEditingDonation(donation.id);

    setDonationForm({
      name: donation.name,
      organization: donation.organization,
      contact: donation.contact,
      foodDetails: donation.foodDetails,
      location: donation.location,
      date: donation.date,
      time: donation.time
    });
  };

  const handleUpdateDonation = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/api/donations/${encodeURIComponent(editingDonation)}`,
        {
          method: 'PUT',
          headers: {
            ...authHeaders,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(donationForm)
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error('Update failed');
      }

      setDonations(prev =>
        prev.map(item =>
          item.id === editingDonation
            ? { ...item, ...donationForm }
            : item
        )
      );

      setEditingDonation(null);

      toast({
        title: 'Updated Successfully',
        description: 'Donation details updated.'
      });

    } catch (error) {
      console.error(error);

      toast({
        title: 'Update Failed',
        description: 'Unable to update donation.',
        variant: 'destructive'
      });
    }
  };

  const startEditRequest = (request) => {
    setEditingRequest(request.id);

    setRequestForm({
      organization: request.organization,
      contact: request.contact,
      foodType: request.foodType,
      quantity: request.quantity,
      location: request.location,
      deliveryType: request.deliveryType,
      additionalInfo: request.additionalInfo || ''
    });
  };

  const handleUpdateRequest = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/api/requests/${encodeURIComponent(editingRequest)}`,
        {
          method: 'PUT',
          headers: {
            ...authHeaders,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestForm)
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error('Update failed');
      }

      setRequests(prev =>
        prev.map(item =>
          item.id === editingRequest
            ? { ...item, ...requestForm }
            : item
        )
      );

      setEditingRequest(null);

      toast({
        title: 'Updated Successfully',
        description: 'Food request details updated.'
      });

    } catch (error) {
      console.error(error);

      toast({
        title: 'Update Failed',
        description: 'Unable to update food request.',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteDonation = async (id) => {
    if (!window.confirm('Are you sure you want to delete this donation?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/donations/${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: authHeaders
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setDonations(prev => prev.filter(item => item.id !== id));

      toast({
        title: 'Deleted Successfully',
        description: 'Donation has been deleted.'
      });

    } catch (error) {
      console.error(error);

      toast({
        title: 'Delete Failed',
        description: 'Unable to delete donation.',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this food request?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/requests/${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: authHeaders
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setRequests(prev => prev.filter(item => item.id !== id));

      toast({
        title: 'Deleted Successfully',
        description: 'Food request has been deleted.'
      });

    } catch (error) {
      console.error(error);

      toast({
        title: 'Delete Failed',
        description: 'Unable to delete food request.',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm('Are you sure you want to delete this contact message?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/contact/${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: authHeaders
        }
      );

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setContactMessages(prev =>
        prev.filter(item => item.id !== id)
      );

      toast({
        title: 'Deleted Successfully',
        description: 'Contact message has been deleted.'
      });

    } catch (error) {
      console.error(error);

      toast({
        title: 'Delete Failed',
        description: 'Unable to delete contact message.',
        variant: 'destructive'
      });
    }
  };

  if (loading) {
    return <div className="container page-content">Loading Dashboard...</div>;
  }

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px'
  };

  return (
    <div className="container page-content admin-dashboard-page">

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <h1 className="page-title">Admin Dashboard</h1>

        <Button variant="destructive" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </Button>
      </div>

      <p className="page-subtitle">Feed The Hunger - Overview</p>

      {/* Dashboard Statistics */}
      <div className="request-grid">

        <Card>
          <CardHeader>
            <CardTitle>
              <Package size={20} /> Total Donations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2>{donations.length}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <ClipboardList size={20} /> Total Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2>{requests.length}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <Mail size={20} /> Contact Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <h2>{contactMessages.length}</h2>
          </CardContent>
        </Card>

      </div>

      {/* Recent Donations */}
      <h2 className="list-title">Recent Donations</h2>

      {donations.length === 0 ? (
        <p>No donations available.</p>
      ) : (
        donations.slice(0, 5).map(donation => (
          <Card key={donation.id} className="request-card">
            <CardContent className="request-content">

              {editingDonation === donation.id ? (
                <form onSubmit={handleUpdateDonation}>
                  <h3>Edit Donation</h3>

                  {[
                    'name',
                    'organization',
                    'contact',
                    'foodDetails',
                    'location'
                  ].map(field => (
                    <input
                      key={field}
                      style={inputStyle}
                      placeholder={field}
                      value={donationForm[field] || ''}
                      onChange={e => setDonationForm({
                        ...donationForm,
                        [field]: e.target.value
                      })}
                      required
                    />
                  ))}

                  <input
                    style={inputStyle}
                    type="date"
                    value={donationForm.date || ''}
                    onChange={e => setDonationForm({
                      ...donationForm,
                      date: e.target.value
                    })}
                    required
                  />

                  <input
                    style={inputStyle}
                    type="time"
                    value={donationForm.time || ''}
                    onChange={e => setDonationForm({
                      ...donationForm,
                      time: e.target.value
                    })}
                    required
                  />

                  <Button type="submit">
                    <Save size={16} /> Save
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditingDonation(null)}
                  >
                    <X size={16} /> Cancel
                  </Button>
                </form>
              ) : (
                <>
                  <h3>{donation.name}</h3>
                  <p>{donation.organization}</p>
                  <p><Utensils size={14} /> {donation.foodDetails}</p>
                  <p>{donation.location}</p>

                  <Button size="sm" onClick={() => startEditDonation(donation)}>
                    <Pencil size={16} /> Edit
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteDonation(donation.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </Button>
                </>
              )}

            </CardContent>
          </Card>
        ))
      )}

      {/* Recent Food Requests */}
      <h2 className="list-title">Recent Food Requests</h2>

      {requests.length === 0 ? (
        <p>No food requests available.</p>
      ) : (
        requests.slice(0, 5).map(request => (
          <Card key={request.id} className="request-card">
            <CardContent className="request-content">

              {editingRequest === request.id ? (
                <form onSubmit={handleUpdateRequest}>
                  <h3>Edit Food Request</h3>

                  {[
                    'organization',
                    'contact',
                    'foodType',
                    'quantity',
                    'location'
                  ].map(field => (
                    <input
                      key={field}
                      style={inputStyle}
                      placeholder={field}
                      value={requestForm[field] || ''}
                      onChange={e => setRequestForm({
                        ...requestForm,
                        [field]: e.target.value
                      })}
                      required
                    />
                  ))}

                  <select
                    style={inputStyle}
                    value={requestForm.deliveryType || 'Pickup'}
                    onChange={e => setRequestForm({
                      ...requestForm,
                      deliveryType: e.target.value
                    })}
                  >
                    <option value="Pickup">Pickup</option>
                    <option value="Delivery">Delivery</option>
                  </select>

                  <textarea
                    style={inputStyle}
                    placeholder="Additional Information"
                    value={requestForm.additionalInfo || ''}
                    onChange={e => setRequestForm({
                      ...requestForm,
                      additionalInfo: e.target.value
                    })}
                  />

                  <Button type="submit">
                    <Save size={16} /> Save
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditingRequest(null)}
                  >
                    <X size={16} /> Cancel
                  </Button>
                </form>
              ) : (
                <>
                  <h3>{request.organization}</h3>
                  <p>{request.foodType}</p>
                  <p>Quantity: {request.quantity}</p>
                  <p>{request.location}</p>

                  <Button size="sm" onClick={() => startEditRequest(request)}>
                    <Pencil size={16} /> Edit
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteRequest(request.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </Button>
                </>
              )}

            </CardContent>
          </Card>
        ))
      )}

      {/* Recent Contact Messages */}
      <h2 className="list-title">
        <Mail size={22} /> Recent Contact Messages
      </h2>

      {contactMessages.length === 0 ? (
        <p>No contact messages available.</p>
      ) : (
        contactMessages.slice(0, 5).map(message => (
          <Card key={message.id} className="request-card">
            <CardContent className="request-content">

              <h3>
                <User size={17} /> {message.name}
              </h3>

              <p>
                <Mail size={15} /> {message.email}
              </p>

              <p>
                <Phone size={15} /> {message.phone}
              </p>

              <p>
                <MessageSquare size={15} /> <strong>{message.subject}</strong>
              </p>

              <p style={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere'
              }}>
                {message.message}
              </p>

              <p style={{ color: '#777', fontSize: '13px' }}>
                <Calendar size={14} />{' '}
                {message.timestamp
                  ? new Date(message.timestamp).toLocaleString()
                  : 'Date unavailable'}
              </p>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDeleteContact(message.id)}
              >
                <Trash2 size={16} /> Delete Message
              </Button>

            </CardContent>
          </Card>
        ))
      )}

    </div>
  );
};

export default AdminDashboard;
