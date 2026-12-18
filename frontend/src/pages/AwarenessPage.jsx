
import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import {
  Recycle,
  HeartHandshake,
  Leaf,
  Users,
  ArrowRight,
  Utensils,
  Globe,
  Sprout,
  Lightbulb,
  HandHeart,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { benefits, mythsFacts, faqs } from '../mockData';

const AwarenessPage = () => {
  const iconMap = {
    'recycle': Recycle,
    'heart-handshake': HeartHandshake,
    'leaf': Leaf,
    'users': Users
  };

  const benefitIcons = [Recycle, HeartHandshake, Leaf, Users];

  return (
    <div className="awareness-page-v2">

      <section className="awareness-hero">
        <div className="awareness-hero-shape shape-one"></div>
        <div className="awareness-hero-shape shape-two"></div>

        <div className="container awareness-hero-container">
          <div className="awareness-hero-content">
            <span className="awareness-eyebrow">
              <Sparkles size={15} />
              KNOW MORE. DO MORE.
            </span>

            <h1>
              Small Actions.
              <span> A Hunger-Free World.</span>
            </h1>

            <p>
              Food is more than just a meal. It is hope, health and happiness.
              Learn how reducing food waste and sharing surplus food can
              transform lives and protect our planet.
            </p>

            <a href="/donate" className="awareness-hero-button">
              Be Part of the Change
              <ArrowRight size={18} />
            </a>

            <div className="awareness-hero-note">
              <HeartHandshake size={19} />
              <span>Every meal shared makes a difference.</span>
            </div>
          </div>

          <div className="awareness-hero-visual">
            <div className="awareness-visual-card">
              <div className="awareness-visual-circle">
                <Utensils size={65} strokeWidth={1.4} />
              </div>
              <h3>Food Has Value</h3>
              <p>Don't waste it. Share it.</p>
              <div className="awareness-visual-footer">
                <Sprout size={17} />
                Care for People & Planet
              </div>
            </div>

            <div className="awareness-floating-tag tag-top">
              <Leaf size={19} />
              <span>Save Resources</span>
            </div>

            <div className="awareness-floating-tag tag-bottom">
              <HandHeart size={19} />
              <span>Share Hope</span>
            </div>
          </div>
        </div>
      </section>

      <section className="awareness-intro-strip">
        <div className="container awareness-intro-grid">
          <div>
            <Globe size={25} />
            <span>Understand the Crisis</span>
          </div>
          <div>
            <Recycle size={25} />
            <span>Reduce Food Waste</span>
          </div>
          <div>
            <HeartHandshake size={25} />
            <span>Support Communities</span>
          </div>
        </div>
      </section>

      <main className="container awareness-main">

        <section className="awareness-benefits-section">
          <div className="awareness-section-heading">
            <span>WHY IT MATTERS</span>
            <h2>Benefits of Food Donation</h2>
            <p>
              A single act of food donation can create positive change
              for people, communities and the environment.
            </p>
          </div>

          <div className="awareness-benefits-grid">
            {benefits.map((benefit, index) => {
              const IconComponent =
                iconMap[benefit.icon] || benefitIcons[index % benefitIcons.length];

              return (
                <Card key={benefit.id} className="awareness-benefit-card">
                  <CardContent className="awareness-benefit-content">
                    <div className="awareness-benefit-icon">
                      <IconComponent size={31} />
                    </div>
                    <span className="awareness-card-number">
                      0{index + 1}
                    </span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="awareness-myths-section">
          <div className="awareness-section-heading">
            <span>KNOW THE TRUTH</span>
            <h2>Myths vs Facts</h2>
            <p>
              Let's clear common misunderstandings about food donation
              and discover the facts that matter.
            </p>
          </div>

          <div className="awareness-myths-grid">
            {mythsFacts.map((item) => (
              <Card key={item.id} className="awareness-myth-card">
                <CardContent className="awareness-myth-content">
                  <div className="awareness-myth-block">
                    <span className="awareness-myth-label">MYTH</span>
                    <p>{item.myth}</p>
                  </div>

                  <div className="awareness-fact-divider">
                    <span></span>
                    <Lightbulb size={19} />
                    <span></span>
                  </div>

                  <div className="awareness-fact-block">
                    <span className="awareness-fact-label">
                      <ShieldCheck size={14} />
                      FACT
                    </span>
                    <p>{item.fact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="awareness-stats-section">
          <div className="awareness-section-heading">
            <span>THE BIG PICTURE</span>
            <h2>Food Waste & Hunger Statistics</h2>
            <p>
              These numbers remind us why responsible food sharing
              and reducing waste are so important.
            </p>
          </div>

          <div className="awareness-stats-grid">
            <Card className="awareness-stat-card stat-green">
              <CardContent>
                <div className="awareness-stat-icon">
                  <Recycle size={25} />
                </div>
                <h3>1.3 Billion Tons</h3>
                <p>
                  Of food is wasted globally every year - enough to feed
                  3 billion people.
                </p>
                <span>GLOBAL FOOD WASTE</span>
              </CardContent>
            </Card>

            <Card className="awareness-stat-card stat-orange">
              <CardContent>
                <div className="awareness-stat-icon">
                  <Users size={25} />
                </div>
                <h3>828 Million</h3>
                <p>
                  People worldwide face chronic hunger and don't know
                  where their next meal will come from.
                </p>
                <span>GLOBAL HUNGER</span>
              </CardContent>
            </Card>

            <Card className="awareness-stat-card stat-blue">
              <CardContent>
                <div className="awareness-stat-icon">
                  <Globe size={25} />
                </div>
                <h3>$1 Trillion</h3>
                <p>
                  Economic loss annually due to food waste - resources
                  that could help fight hunger.
                </p>
                <span>ECONOMIC LOSS</span>
              </CardContent>
            </Card>

            <Card className="awareness-stat-card stat-purple">
              <CardContent>
                <div className="awareness-stat-icon">
                  <Leaf size={25} />
                </div>
                <h3>8-10%</h3>
                <p>
                  Of global greenhouse gas emissions come from food
                  waste in landfills.
                </p>
                <span>ENVIRONMENTAL IMPACT</span>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="awareness-faq-section">
          <div className="awareness-section-heading">
            <span>HAVE QUESTIONS?</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Find answers to common questions about food donation
              and our mission.
            </p>
          </div>

          <div className="awareness-faq-container">
            <Accordion type="single" collapsible className="awareness-faq-accordion">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={`item-${faq.id}`}
                  className="awareness-faq-item"
                >
                  <AccordionTrigger className="awareness-faq-question">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="awareness-faq-answer">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="awareness-cta-section">
          <div className="awareness-cta-card">
            <div className="awareness-cta-icon">
              <HeartHandshake size={45} />
            </div>

            <span>BE THE REASON SOMEONE SMILES</span>
            <h2>Every Action Counts.</h2>
            <p>
              Whether you're donating surplus food or spreading awareness,
              you're part of the solution. Let's work together to reduce
              food waste and fight hunger.
            </p>

            <div className="awareness-cta-buttons">
              <a href="/donate" className="awareness-cta-primary">
                Donate Food Now
                <ArrowRight size={17} />
              </a>
              <a href="/contact" className="awareness-cta-secondary">
                Get Involved
              </a>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default AwarenessPage;
