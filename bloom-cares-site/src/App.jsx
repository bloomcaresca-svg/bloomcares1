import React from 'react';

const heroImg = 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1600&auto=format&fit=crop';
const cleaningImg = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop';
const mealsImg = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop';
const supportImg = 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop';
const educationImg = 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop';

const painPoints = [
  {
    title: 'Low energy and fatigue',
    text: 'Many women feel exhausted during pregnancy, making even normal daily tasks feel overwhelming.',
    icon: '⏰',
  },
  {
    title: 'Household work becomes harder',
    text: 'Cleaning, laundry, standing for long periods, and staying organized can become stressful as the body changes.',
    icon: '✨',
  },
  {
    title: 'Healthy meals take time',
    text: 'Eating well matters, but meal planning and cooking can feel like too much during pregnancy.',
    icon: '🍲',
  },
  {
    title: 'Emotional ups and downs',
    text: 'Stress, anxiety, mood changes, and feeling unsupported are common during pregnancy.',
    icon: '💗',
  },
  {
    title: 'Too much confusing information',
    text: 'Many women want clear, kind guidance about pregnancy, routines, self-care, and what to expect.',
    icon: '📘',
  },
  {
    title: 'Need for practical support',
    text: 'Sometimes the biggest need is simple: dependable help that makes home life lighter and calmer.',
    icon: '🤱',
  },
];

const services = [
  {
    title: 'Home Cleaning',
    text: 'Light, respectful cleaning support to keep the home fresh, calm, and manageable.',
    img: cleaningImg,
    icon: '✨',
  },
  {
    title: 'Laundry Help',
    text: 'Washing, folding, and keeping essentials organized so mothers can rest more.',
    img: cleaningImg,
    icon: '🧺',
  },
  {
    title: 'Healthy Meals',
    text: 'Fresh, nourishing meal support to reduce stress and support a healthy weekly routine.',
    img: mealsImg,
    icon: '🍲',
  },
  {
    title: 'Emotional Support',
    text: 'Warm, compassionate support so mothers feel heard, reassured, and less alone.',
    img: supportImg,
    icon: '💖',
  },
  {
    title: 'Pregnancy Education',
    text: 'Simple guidance on routines, wellness, rest, and practical pregnancy care at home.',
    img: educationImg,
    icon: '📚',
  },
  {
    title: 'Trusted Care',
    text: 'A service built around dignity, comfort, privacy, and support throughout the pregnancy journey.',
    img: heroImg,
    icon: '🛡️',
  },
];

const steps = [
  'Tell us what kind of support you need',
  'Choose the package that fits your weekly routine',
  'Receive in-home help with meals, laundry, cleaning, and care',
  'Feel more supported, calm, and cared for each week',
];

const packageCards = [
  {
    name: 'Package 1',
    price: '$1,599',
    subtitle: '2 hours × 2 days per week × 4 weeks',
    description:
      'A lighter weekly support plan for mothers who want reliable help with the essentials at home.',
    fit: 'Best for mothers who need steady help without frequent visits.',
    features: [
      'Meal support and healthy food help',
      'Laundry and light home cleaning',
      'Emotional support and caring check-ins',
      'Pregnancy guidance and practical education',
      '8 total visits across 4 weeks',
    ],
  },
  {
    name: 'Package 2',
    price: '$1,899',
    subtitle: '2.5 hours × 3 days per week × 4 weeks',
    description:
      'A stronger, more hands-on support plan with more weekly time in the home for comfort and routine help.',
    fit: 'Best for mothers who want more frequent visits and deeper day-to-day support.',
    features: [
      'More frequent meal and home support',
      'Laundry, cleaning, and home reset help',
      'More dedicated emotional support time',
      'Pregnancy education and practical guidance',
      '12 total visits across 4 weeks',
    ],
    featured: true,
  },
];

function Header() {
  return (
    <header className="site-header">
      <div className="logo-wrap">
        <div className="logo-badge">🌸</div>
        <div>
          <div className="brand-name">Bloom Cares</div>
          <div className="brand-subtitle">Pregnancy support &amp; care</div>
        </div>
      </div>
      <a className="button primary" href="tel:+14376606005">Book a Consultation</a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section">
      <div className="hero-grid container">
        <div>
          <div className="pill">💗 Support for mothers during pregnancy</div>
          <h1>Gentle pregnancy support for a calmer, healthier home.</h1>
          <p className="hero-text">
            Bloom Cares helps pregnant women with practical home support including cleaning,
            laundry, healthy meals, emotional support, and pregnancy education.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="tel:+14376606005">Call Now</a>
            <a className="button secondary" href="#services">View Services</a>
          </div>
        </div>
        <div className="image-card large">
          <img src={heroImg} alt="Pregnant woman being comforted at home" />
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="container">
        <Header />
      </div>
      <Hero />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Pregnancy brings real daily challenges.</h2>
          </div>
          <div className="grid cards-3">
            {painPoints.map((item) => (
              <article className="card" key={item.title}>
                <div className="icon-circle">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt-section" id="services">
        <div className="container">
          <div className="grid cards-3">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <img src={service.img} alt={service.title} />
                <div className="service-content">
                  <div className="icon-circle small">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="dark-box">
            <h2>How it works</h2>
            <div className="steps-list">
              {steps.map((step, index) => (
                <div className="step-row" key={step}>
                  <div className="step-number">{index + 1}</div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="image-card medium">
            <img src={educationImg} alt="Pregnancy guidance and support" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="packages-box">
            <div className="section-heading light">
              <h2>Choose your care package</h2>
              <p>
                These packages are built around your core needs: meals, laundry, cleaning,
                emotional support, and practical pregnancy guidance. The main difference is how
                much weekly time and hands-on support you receive.
              </p>
            </div>

            <div className="grid cards-2">
              {packageCards.map((pkg) => (
                <article className={`package-card ${pkg.featured ? 'featured' : ''}`} key={pkg.name}>
                  <div className="package-top">
                    <div>
                      <h3>{pkg.name}</h3>
                      <div className="package-price">{pkg.price}</div>
                      <div className="package-subtitle">{pkg.subtitle}</div>
                    </div>
                    {pkg.featured ? <span className="tag">More Support</span> : null}
                  </div>

                  <p>{pkg.description}</p>

                  <div className="fit-box">
                    <strong>What this package is good for:</strong>
                    <p>{pkg.fit}</p>
                  </div>

                  <ul className="feature-list">
                    {pkg.features.map((feature) => (
                      <li key={feature}>✓ {feature}</li>
                    ))}
                  </ul>

                  <a className="button primary full" href="tel:+14376606005">
                    Call (437) 660-6005
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
