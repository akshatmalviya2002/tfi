import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import './HomePage.css';

export default function HomePage({ onFellowshipClick }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleRegisterNow = () => {
    onFellowshipClick();
  };

  return (
    <div className={`home ${loaded ? 'home--loaded' : ''}`}>
      {/* Navigation Bar */}
      <header className="home__header">
        <div className="container">
          <nav className="home__nav">
            <a href="#" className="home__logo" onClick={(e) => { e.preventDefault(); }}>
              <span className="home__logo-text">Teach For India</span>
            </a>
            <div className="home__nav-links">
              <a href="#" className="home__nav-link">Home</a>
              <a href="#" className="home__nav-link">About Us</a>
              <a href="#" className="home__nav-link">The Fellowship</a>
              <a href="#" className="home__nav-link">Programs</a>
              <a href="#" className="home__nav-link">Get Involved</a>
              <a href="#" className="home__nav-link">Impact</a>
              <Button variant="ghost" size="sm">Donate</Button>
              <Button variant="primary" size="sm" onClick={handleRegisterNow}>Register Now</Button>
            </div>
            <button className="home__mobile-menu" aria-label="Menu">
              <span /><span /><span />
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="home__hero">
        <div className="container">
          <div className="home__hero-content">
            <p className="home__hero-tag">Teach For India</p>
            <h1 className="home__hero-title">
              ONE DAY,
              <br />
              EVERY CHILD
              <br />
              WILL ATTAIN
              <br />
              AN EXCELLENT
              <br />
              EDUCATION.
            </h1>
            <p className="home__hero-subtitle">
              We are a movement of leaders working to ensure that every child in India has access to a quality education.
            </p>
            <div className="home__hero-cta">
              <Button variant="primary" size="xl" onClick={handleRegisterNow}>
                Explore the Fellowship
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Photography — Editorial Image Block */}
      <section className="home__hero-image">
        <div className="home__hero-image-inner">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=1400&q=80&auto=format&fit=crop"
            alt="Students in a classroom learning together"
            className="home__hero-image-img"
            loading="lazy"
          />
          <div className="home__hero-image-overlay" />
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="home__impact">
        <div className="container">
          <div className="home__impact-grid">
            <div className="home__impact-item">
              <span className="home__impact-number">50K+</span>
              <span className="home__impact-label">Students Reached</span>
            </div>
            <div className="home__impact-item">
              <span className="home__impact-number">4,500+</span>
              <span className="home__impact-label">Fellows & Alumni</span>
            </div>
            <div className="home__impact-item">
              <span className="home__impact-number">10</span>
              <span className="home__impact-label">Cities Across India</span>
            </div>
            <div className="home__impact-item">
              <span className="home__impact-number">22</span>
              <span className="home__impact-label">Years of Impact</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="home__about">
        <div className="container">
          <div className="home__about-grid">
            <div className="home__about-content">
              <p className="home__section-label">About Teach For India</p>
              <h2 className="home__about-title">
                A MOVEMENT
                <br />
                FOR EQUITY.
              </h2>
              <div className="home__about-text">
                <p>
                  Teach For India is part of the global Teach For All network. We recruit
                  India's brightest leaders to teach in under-resourced schools for two years,
                  creating a powerful force of change-makers committed to educational equity.
                </p>
                <p>
                  Our Fellows work alongside teachers, principals, and communities to ensure
                  that every child — regardless of background — has the opportunity to fulfill
                  their potential.
                </p>
              </div>
            </div>
            <div className="home__about-decoration">
              <div className="home__about-line" />
              <div className="home__about-line" />
              <div className="home__about-line" />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Photography — Full-width Image */}
      <section className="home__photo-block">
        <div className="container">
            <div className="home__photo-block-inner">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1400&q=80&auto=format&fit=crop"
                alt="Fellows working with students in an Indian classroom"
                className="home__photo-block-img"
                loading="lazy"
              />
              <div className="home__photo-block-overlay" />
            </div>
        </div>
      </section>

      {/* Mission Section — Card Carousel */}
      <section className="home__mission">
        <div className="container">
          <p className="home__section-label">Our Mission</p>
          <h2 className="home__mission-title">
            BUILDING A
            <br />
            NATION OF
            <br />
            LEADERS.
          </h2>
          <div className="home__mission-cards">
            <div className="home__mission-card">
              <span className="home__mission-card-num" aria-hidden="true">01</span>
              <h3 className="home__mission-card-title">Educational Equity</h3>
              <p className="home__mission-card-text">
                We believe that education is the single most powerful tool to break the cycle
                of poverty. Our mission is to build a movement of leaders who will work
                collectively to ensure that every child in India receives an excellent education.
              </p>
            </div>
            <div className="home__mission-card">
              <span className="home__mission-card-num" aria-hidden="true">02</span>
              <h3 className="home__mission-card-title">Leadership Development</h3>
              <p className="home__mission-card-text">
                We recruit and train India's brightest leaders to teach in under-resourced
                schools, creating a powerful force of change-makers committed to systemic reform.
              </p>
            </div>
            <div className="home__mission-card">
              <span className="home__mission-card-num" aria-hidden="true">03</span>
              <h3 className="home__mission-card-title">Collective Impact</h3>
              <p className="home__mission-card-text">
                Our 4,500+ alumni work across education, social enterprise, government, and
                business, driving systemic change that ensures every child has the opportunity
                to fulfill their potential.
              </p>
            </div>
            <div className="home__mission-card">
              <span className="home__mission-card-num" aria-hidden="true">04</span>
              <h3 className="home__mission-card-title">Nation Building</h3>
              <p className="home__mission-card-text">
                Together with communities, schools, and partners, we are building a nation
                where every child — regardless of background — attains an excellent education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fellowship Highlight */}
      <section className="home__fellowship">
        <div className="container">
          <div className="home__fellowship-header">
            <p className="home__section-label">The Fellowship</p>
            <h2 className="home__fellowship-title">
              A TWO-YEAR
              <br />
              JOURNEY OF
              <br />
              IMPACT.
            </h2>
          </div>
          <div className="home__fellowship-grid">
            <div className="home__fellowship-card">
              <span className="home__fellowship-card-num">01</span>
              <h3 className="home__fellowship-card-title">Teach</h3>
              <p className="home__fellowship-card-text">
                Lead a classroom in an under-resourced school, reaching students who need
                excellent educators the most.
              </p>
            </div>
            <div className="home__fellowship-card">
              <span className="home__fellowship-card-num">02</span>
              <h3 className="home__fellowship-card-title">Lead</h3>
              <p className="home__fellowship-card-text">
                Develop leadership skills through intensive training, coaching, and real-world
                problem-solving in schools.
              </p>
            </div>
            <div className="home__fellowship-card">
              <span className="home__fellowship-card-num">03</span>
              <h3 className="home__fellowship-card-title">Transform</h3>
              <p className="home__fellowship-card-text">
                Join a lifelong network of 4,500+ alumni working across sectors to create
                systemic change in education.
              </p>
            </div>
          </div>
          <div className="home__fellowship-cta">
            <Button variant="primary" size="lg" onClick={handleRegisterNow}>
              Learn More About the Fellowship
            </Button>
          </div>
        </div>
      </section>

      {/* Editorial Photography — Large Horizontal Section */}
      <section className="home__photo-wide">
        <div className="home__photo-wide-inner">
          <img
            src="https://images.pexels.com/photos/3231359/pexels-photo-3231359.jpeg?auto=compress&w=1260&h=750&dpr=1"
            alt="Girls in school uniforms listening in a classroom"
            className="home__photo-wide-img"
            loading="lazy"
          />
          <div className="home__photo-wide-overlay" />
        </div>
      </section>

      {/* Get Involved */}
      <section className="home__involve">
        <div className="container">
          <p className="home__section-label">Get Involved</p>
          <h2 className="home__involve-title">
            OTHER WAYS TO
            <br />
            MAKE AN IMPACT.
          </h2>
          <div className="home__involve-grid">
            <div className="home__involve-card">
              <span className="home__involve-card-num">01</span>
              <h3 className="home__involve-card-title">Volunteer</h3>
              <p className="home__involve-card-text">
                Support our work in classrooms and communities across India.
              </p>
            </div>
            <div className="home__involve-card">
              <span className="home__involve-card-num">02</span>
              <h3 className="home__involve-card-title">Campus Ambassador</h3>
              <p className="home__involve-card-text">
                Spread the word on your campus and help recruit the next cohort of Fellows.
              </p>
            </div>
            <div className="home__involve-card">
              <span className="home__involve-card-num">03</span>
              <h3 className="home__involve-card-title">Careers</h3>
              <p className="home__involve-card-text">
                Join our team and work towards educational equity full-time.
              </p>
            </div>
            <div className="home__involve-card">
              <span className="home__involve-card-num">04</span>
              <h3 className="home__involve-card-title">Donate</h3>
              <p className="home__involve-card-text">
                Your contribution helps us reach more children with quality education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home__footer">
        <div className="container">
          <div className="home__footer-grid">
            <div className="home__footer-brand">
              <span className="home__footer-logo">Teach For India</span>
              <p className="home__footer-desc">
                Part of the Teach For All network.
              </p>
            </div>
            <div className="home__footer-links">
              <div className="home__footer-col">
                <span className="home__footer-col-title">About</span>
                <a href="#">Our Story</a>
                <a href="#">Team</a>
                <a href="#">Board</a>
                <a href="#">Careers</a>
              </div>
              <div className="home__footer-col">
                <span className="home__footer-col-title">Program</span>
                <a href="#">Fellowship</a>
                <a href="#">Alumni</a>
                <a href="#">Impact</a>
                <a href="#">Apply</a>
              </div>
              <div className="home__footer-col">
                <span className="home__footer-col-title">Support</span>
                <a href="#">Donate</a>
                <a href="#">Volunteer</a>
                <a href="#">Partner</a>
                <a href="#">Contact</a>
              </div>
            </div>
          </div>
          <div className="home__footer-bottom">
            <p>&copy; 2026 Teach For India. All rights reserved.</p>
            <div className="home__footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}