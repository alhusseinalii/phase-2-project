import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('Home');

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you! Your message has been received.');
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-logo">Phase 2 Solution</div>
        <ul className="nav-links">
          <li className={currentPage === 'Home' ? 'active' : ''} onClick={() => setCurrentPage('Home')}>Home</li>
          <li className={currentPage === 'About' ? 'active' : ''} onClick={() => setCurrentPage('About')}>About</li>
          <li className={currentPage === 'Services' ? 'active' : ''} onClick={() => setCurrentPage('Services')}>Services</li>
          <li className={currentPage === 'Contact' ? 'active' : ''} onClick={() => setCurrentPage('Contact')}>Contact</li>
        </ul>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        {currentPage === 'Home' && (
          <div className="page home-page">
            <h1>Automate Your Daily Tasks Instantly</h1>
            <p>Welcome to our Phase 2 web application. This platform helps you organize workflows, track progress, and manage daily objectives smoothly in one responsive interface.</p>
            <button className="cta-button" onClick={() => setCurrentPage('Services')}>Explore Features</button>
          </div>
        )}

        {currentPage === 'About' && (
          <div className="page about-page">
            <h2>About Our Project</h2>
            <p>This web application was developed as part of the CSCI390 Phase 2 project requirement. It focuses on solving modern productivity bottlenecks using a functional, clean frontend framework[cite: 2, 9, 10].</p>
            <p>Built completely using standard React components to demonstrate clear layout architecture and interface design principles[cite: 5, 6].</p>
          </div>
        )}

        {currentPage === 'Services' && (
          <div className="page services-page">
            <h2>Our Core Features</h2>
            <div className="services-grid">
              <div className="service-card">
                <h3>⚡ Real-Time Tracking</h3>
                <p>Monitor your project statuses dynamically and keep your dashboard logs updated with zero latency.</p>
              </div>
              <div className="service-card">
                <h3>📊 Performance Metrics</h3>
                <p>Visualize timelines and automated workflows using clean, structured CSS layout modules.</p>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'Contact' && (
          <div className="page contact-page">
            <h2>Get In Touch</h2>
            <p>Have questions or feedback regarding our solution? Drop us a line using the form below.</p>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label>Name:</label>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <label>Message:</label>
                <textarea rows={4} placeholder="Your Message..." required></textarea>
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} TaskAutomate Platform. Built for CSC1390 Web Programming[cite: 2].</p>
      </footer>
    </div>
  );
}

export default App;