import React from 'react';
import { BookOpen, Users, Target, Award } from 'lucide-react';
import contentData from '../../data/content.json';
import './About.css';

const About = () => {
  const { about } = contentData;

  const features = [
    {
      icon: BookOpen,
      title: "Smart Organization",
      description: "Organize your study materials and tasks with our intelligent categorization system."
    },
    {
      icon: Users,
      title: "Student-Focused",
      description: "Built specifically for students, by students who understand your challenges."
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Set and track your academic goals with our comprehensive progress tracking."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Join thousands of students who have improved their academic performance."
    }
  ];

  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>{about.title}</h1>
          <p className="about-description">{about.content}</p>
        </div>

        <div className="mission-section">
          <div className="mission-card">
            <h2>Our Mission</h2>
            <p>{about.mission}</p>
          </div>
        </div>

        <div className="features-section">
          <h2>What Makes StudyHub Special</h2>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Accessibility</h3>
              <p>We believe quality education tools should be accessible to everyone, regardless of their background or resources.</p>
            </div>
            <div className="value-card">
              <h3>Innovation</h3>
              <p>We continuously innovate to provide the most effective and user-friendly study management experience.</p>
            </div>
            <div className="value-card">
              <h3>Community</h3>
              <p>We foster a supportive community where students can learn, grow, and succeed together.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;