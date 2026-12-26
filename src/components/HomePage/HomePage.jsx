import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckSquare, TrendingUp, Target, Smartphone, Monitor, Users, Star, Mail, Phone, MapPin, Send } from 'lucide-react';
import contentData from '../../data/content.json';
import './HomePage.css';

const HomePage = () => {
  const { homepage } = contentData;

  return (
    <div className="homepage">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{homepage.hero.title}</h1>
            <p className="hero-subtitle">{homepage.hero.subtitle}</p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn btn-primary hero-cta">
                {homepage.hero.cta}
              </Link>
              <Link to="/about" className="btn btn-secondary hero-cta-secondary">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <Calendar size={48} />
              <h3>Smart Planning</h3>
              <p>Organize your study schedule efficiently</p>
            </div>
          </div>
        </div>
      </section>

      <section className="preview-section">
        <div className="container">
          <h2 className="section-title">See StudyHub in Action</h2>
          <p className="section-subtitle">Experience our intuitive dashboard on any device</p>
          
          <div className="preview-showcase">
            <div className="device-preview desktop-preview">
              <div className="device-frame desktop-frame">
                <div className="device-screen">
                  <div className="preview-content">
                    <div className="preview-header">
                      <div className="preview-nav">
                        <div className="nav-item active">Dashboard</div>
                        <div className="nav-item">Calendar</div>
                        <div className="nav-item">Progress</div>
                      </div>
                    </div>
                    <div className="preview-body">
                      <div className="task-preview">
                        <div className="task-item">
                          <div className="task-checkbox"></div>
                          <div className="task-content">
                            <div className="task-title">Complete Math Assignment</div>
                            <div className="task-meta">Due: Today • High Priority</div>
                          </div>
                        </div>
                        <div className="task-item completed">
                          <div className="task-checkbox checked"></div>
                          <div className="task-content">
                            <div className="task-title">Read Chapter 5</div>
                            <div className="task-meta">Completed • Medium Priority</div>
                          </div>
                        </div>
                        <div className="task-item">
                          <div className="task-checkbox"></div>
                          <div className="task-content">
                            <div className="task-title">Prepare for Quiz</div>
                            <div className="task-meta">Due: Tomorrow • Low Priority</div>
                          </div>
                        </div>
                      </div>
                      <div className="stats-preview">
                        <div className="stat-card">
                          <div className="stat-number">12</div>
                          <div className="stat-label">Total Tasks</div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-number">8</div>
                          <div className="stat-label">Completed</div>
                        </div>
                        <div className="stat-card">
                          <div className="stat-number">67%</div>
                          <div className="stat-label">Progress</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="device-label">
                <Monitor size={20} />
                <span>Desktop Experience</span>
              </div>
            </div>

            <div className="device-preview mobile-preview">
              <div className="device-frame mobile-frame">
                <div className="device-screen">
                  <div className="preview-content mobile-content">
                    <div className="mobile-header">
                      <div className="mobile-title">StudyHub</div>
                      <div className="mobile-menu">☰</div>
                    </div>
                    <div className="mobile-body">
                      <div className="mobile-greeting">Good Morning, James</div>
                      <div className="mobile-date">Mon, 10 Sept</div>
                      <div className="mobile-tasks">
                        <div className="mobile-task high">
                          <div className="task-dot"></div>
                          <span>BIOLOGY</span>
                        </div>
                        <div className="mobile-task medium">
                          <div className="task-dot"></div>
                          <span>WORLD HISTORY</span>
                        </div>
                        <div className="mobile-task low">
                          <div className="task-dot"></div>
                          <span>Basketball away game</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="device-label">
                <Smartphone size={20} />
                <span>Mobile Optimized</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose StudyHub?</h2>
          <div className="features-grid">
            {homepage.features.map((feature, index) => {
              const icons = [CheckSquare, Calendar, TrendingUp, Target];
              const Icon = icons[index];
              
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Students Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p>"StudyHub completely transformed how I organize my studies. My grades improved significantly!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div className="author-info">
                  <div className="author-name">Sarah Johnson</div>
                  <div className="author-role">Computer Science Student</div>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p>"The calendar view and priority system help me stay on top of all my assignments and deadlines."</p>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <div className="author-name">Michael Chen</div>
                  <div className="author-role">Business Major</div>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p>"Simple, intuitive, and effective. StudyHub is exactly what every student needs for success."</p>
              <div className="testimonial-author">
                <div className="author-avatar">E</div>
                <div className="author-info">
                  <div className="author-name">Emily Rodriguez</div>
                  <div className="author-role">Pre-Med Student</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Active Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500,000+</div>
              <div className="stat-label">Tasks Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Available</div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Have questions about StudyHub? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-text">
                    <div className="contact-label">Email</div>
                    <div className="contact-value">support@studyhub.com</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <Phone size={20} />
                  </div>
                  <div className="contact-text">
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">+1 (555) 123-4567</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-text">
                    <div className="contact-label">Address</div>
                    <div className="contact-value">123 Education St, Learning City, LC 12345</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="Enter your first name" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Enter your email address" />
                </div>
                
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="What's this about?" />
                </div>
                
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Tell us more about your inquiry..."></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary contact-submit">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Study Habits?</h2>
            <p>Join thousands of students who have improved their academic performance with StudyHub.</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-primary">
                Get Started Free
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-brand">
                <div className="footer-logo">
                  <Calendar size={32} />
                  <span>StudyHub</span>
                </div>
                <p>Empowering students to achieve academic excellence through smart study management and organization.</p>
                <div className="social-links">
                  <a href="#" className="social-link">Facebook</a>
                  <a href="#" className="social-link">Twitter</a>
                  <a href="#" className="social-link">Instagram</a>
                  <a href="#" className="social-link">LinkedIn</a>
                </div>
              </div>
            </div>
            
            <div className="footer-section">
              <h3>Product</h3>
              <ul className="footer-links">
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/about">Features</Link></li>
                <li><a href="#contact">Pricing</a></li>
                <li><a href="#contact">Updates</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Company</h3>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#contact">Careers</a></li>
                <li><a href="#contact">Press</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Resources</h3>
              <ul className="footer-links">
                <li><Link to="/tips">Study Tips</Link></li>
                <li><a href="#contact">Help Center</a></li>
                <li><a href="#contact">Privacy Policy</a></li>
                <li><a href="#contact">Terms of Service</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Stay Updated</h3>
              <p>Subscribe to our newsletter for study tips and updates.</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email" />
                <button type="submit" className="btn btn-primary newsletter-btn">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p>2024 @StudyHub. All rights reserved.</p>
              <div className="footer-bottom-links">
                <a href="#contact">Privacy</a>
                <a href="#contact">Terms</a>
                <a href="#contact">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;