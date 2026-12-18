
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Heart,
  Utensils,
  ClipboardList,
  LogOut,
  ArrowRight,
  HandHeart,
} from "lucide-react";

const API_URL = process.env.REACT_APP_BACKEND_URL || "http://127.0.0.1:8000";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          localStorage.removeItem("userToken");
          localStorage.removeItem("userData");
          navigate("/login");
          return;
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Profile loading failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    navigate("/login");
  };

  if (loading) {
    return <div className="user-dashboard-loading">Loading dashboard...</div>;
  }

  if (!user) {
    return <div className="user-dashboard-loading">Unable to load profile.</div>;
  }

  return (
    <div className="user-dashboard">
      <div className="user-dashboard-header">
        <div>
          <span className="user-dashboard-tag">USER DASHBOARD</span>
          <h1>Welcome, {user.name}!</h1>
          <p>Thank you for being part of Feed The Hunger.</p>
        </div>

        <button className="user-logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="user-profile-card">
        <div className="user-avatar">
          <User size={32} />
        </div>

        <div>
          <h2>{user.name}</h2>
          <p>
            <Mail size={15} /> {user.email}
          </p>
          <span className="user-role">{user.role || "User"}</span>
        </div>
      </div>

      <div className="user-dashboard-section">
        <h2>What would you like to do today?</h2>
        <p>Every small contribution can make a big difference.</p>

        <div className="user-action-grid">
          <div className="user-action-card">
            <div className="user-action-icon donate-icon">
              <Heart size={27} />
            </div>
            <h3>Donate Food</h3>
            <p>Share surplus food with people who need it.</p>
            <Link to="/donate">
              Donate Now <ArrowRight size={17} />
            </Link>
          </div>

          <div className="user-action-card">
            <div className="user-action-icon request-icon">
              <Utensils size={27} />
            </div>
            <h3>Request Food</h3>
            <p>Submit a food request for your organization.</p>
            <Link to="/request">
              Request Food <ArrowRight size={17} />
            </Link>
          </div>

          <div className="user-action-card">
            <div className="user-action-icon impact-icon">
              <ClipboardList size={27} />
            </div>
            <h3>How It Works</h3>
            <p>Understand how our food donation platform works.</p>
            <Link to="/how-it-works">
              Learn More <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      <div className="user-dashboard-banner">
        <HandHeart size={38} />
        <div>
          <h2>Together, We Can Fight Hunger</h2>
          <p>Your kindness can bring hope to someone's life.</p>
        </div>
        <Link to="/awareness">Explore More</Link>
      </div>
    </div>
  );
};

export default UserDashboard;
