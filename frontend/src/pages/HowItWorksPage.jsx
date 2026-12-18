
import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import {
  UserPlus,
  Utensils,
  Heart,
  ArrowRight,
  CheckCircle2,
  HandHeart,
  Truck,
  Users,
  Sparkles
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { howItWorksSteps } from '../mockData';

const HowItWorksPage = () => {
  const iconMap = {
    'user-plus': UserPlus,
    'utensils': Utensils,
    'heart': Heart
  };

  const donorSteps = [
    'Fill out the donation form with available food details',
    'Mention the pickup location and convenient time',
    'Submit your donation for coordination',
    'Food is collected and distributed to people in need'
  ];

  const organizationSteps = [
    'Submit a food request with your organization details',
    'Specify the food type and quantity required',
    'Wait for the request to be reviewed and coordinated',
    'Receive food to serve your beneficiaries'
  ];

  return (
    <div className="how-page-v2">
      <section className="how-hero">
        <div className="how-hero-glow how-glow-one"></div>
        <div className="how-hero-glow how-glow-two"></div>

        <div className="container how-hero-content">
          <div className="how-eyebrow">
            <Sparkles size={16} />
            SIMPLE. MEANINGFUL. IMPACTFUL.
          </div>

          <h1>
            Small Steps.
            <span> Big Difference.</span>
          </h1>

          <p>
            Turning surplus food into hope through a simple process
            that connects food donors with organizations serving people in need.
          </p>

          <div className="how-hero-actions">
            <Button asChild size="lg" className="how-primary-btn">
              <Link to="/donate">Start Donating <ArrowRight size={18} /></Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="how-secondary-btn">
              <Link to="/request">Request Food</Link>
            </Button>
          </div>

          <div className="how-hero-note">
            <Heart size={17} />
            Every meal shared creates a little more hope.
          </div>
        </div>
      </section>

      <section className="how-steps-section container">
        <div className="how-section-heading">
          <span>THE PROCESS</span>
          <h2>How It Works</h2>
          <p>Three simple steps to make food sharing meaningful.</p>
        </div>

        <div className="how-steps-grid">
          {howItWorksSteps.map((step, index) => {
            const IconComponent = iconMap[step.icon] || Heart;

            return (
              <React.Fragment key={step.id}>
                <Card className="how-step-card">
                  <CardContent className="how-step-content">
                    <div className="how-step-top">
                      <span className="how-step-number">
                        STEP {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="how-step-icon">
                        <IconComponent size={30} />
                      </div>
                    </div>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </CardContent>
                </Card>

                {index < howItWorksSteps.length - 1 && (
                  <div className="how-step-connector">
                    <ArrowRight size={23} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      <section className="how-journey-section">
        <div className="container">
          <div className="how-section-heading">
            <span>BE PART OF THE CHANGE</span>
            <h2>Choose Your Journey</h2>
            <p>Whether you have food to share or need food support, there is a place for you.</p>
          </div>

          <div className="how-journey-grid">
            <Card className="how-journey-card donor-journey">
              <CardContent className="how-journey-content">
                <div className="how-journey-icon">
                  <HandHeart size={32} />
                </div>

                <span className="how-journey-tag">FOR DONORS</span>
                <h3>Share Food. Spread Hope.</h3>
                <p>
                  Have extra food from your restaurant, event or organization?
                  Share it with people who need it.
                </p>

                <ul>
                  {donorSteps.map((item, index) => (
                    <li key={index}>
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="how-journey-btn">
                  <Link to="/donate">Donate Food <ArrowRight size={17} /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="how-journey-card org-journey">
              <CardContent className="how-journey-content">
                <div className="how-journey-icon">
                  <Users size={32} />
                </div>

                <span className="how-journey-tag">FOR ORGANIZATIONS</span>
                <h3>Request Food. Serve More.</h3>
                <p>
                  Are you an NGO, orphanage or community organization?
                  Request food support for your beneficiaries.
                </p>

                <ul>
                  {organizationSteps.map((item, index) => (
                    <li key={index}>
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="how-journey-btn">
                  <Link to="/request">Request Food <ArrowRight size={17} /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="how-impact-section container">
        <div className="how-impact-heading">
          <div>
            <span>OUR MISSION IN ACTION</span>
            <h2>Every Contribution Counts</h2>
            <p>Together, we can build a community where good food never goes to waste.</p>
          </div>
          <div className="how-impact-symbol">
            <Heart size={34} />
          </div>
        </div>

        <div className="how-impact-grid">
          <div className="how-impact-item">
            <Utensils size={25} />
            <strong>500+</strong>
            <span>Food Donations</span>
          </div>
          <div className="how-impact-item">
            <Heart size={25} />
            <strong>10,000+</strong>
            <span>Meals Served</span>
          </div>
          <div className="how-impact-item">
            <Users size={25} />
            <strong>50+</strong>
            <span>Partner NGOs</span>
          </div>
          <div className="how-impact-item">
            <Truck size={25} />
            <strong>5 Tons</strong>
            <span>Food Waste Reduced</span>
          </div>
        </div>
      </section>

      <section className="how-final-cta">
        <div className="container how-final-content">
          <div>
            <span>YOUR ACTION MATTERS</span>
            <h2>Be Someone's Reason to Smile.</h2>
            <p>Join us in making surplus food a source of hope.</p>
          </div>

          <div className="how-final-buttons">
            <Button asChild size="lg">
              <Link to="/donate">Donate Food</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
