import React from 'react';
import { Lightbulb, Clock, Target, BookOpen, Heart } from 'lucide-react';
import contentData from '../../data/content.json';
import './Tips.css';

const Tips = () => {
  const { tips } = contentData;

  const tipIcons = [Clock, Target, BookOpen, Lightbulb, Heart];

  return (
    <div className="tips-page">
      <div className="container">
        <div className="tips-header">
          <h1>Study Tips & Best Practices</h1>
          <p>Proven strategies to enhance your learning and boost your academic performance</p>
        </div>

        <div className="tips-grid">
          {tips.map((tip, index) => {
            const Icon = tipIcons[index % tipIcons.length];
            
            return (
              <div key={index} className="tip-card">
                <div className="tip-icon">
                  <Icon size={32} />
                </div>
                <div className="tip-content">
                  <h3>{tip.title}</h3>
                  <p>{tip.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="additional-tips">
          <h2>More Study Strategies</h2>
          
          <div className="strategy-sections">
            <div className="strategy-section">
              <h3>Time Management</h3>
              <ul>
                <li>Use time-blocking to allocate specific hours for different subjects</li>
                <li>Take regular breaks to maintain focus and prevent burnout</li>
                <li>Prioritize tasks based on deadlines and importance</li>
                <li>Avoid multitasking - focus on one task at a time</li>
              </ul>
            </div>

            <div className="strategy-section">
              <h3>Study Environment</h3>
              <ul>
                <li>Find a quiet, well-lit space dedicated to studying</li>
                <li>Keep your study area organized and clutter-free</li>
                <li>Minimize distractions by turning off notifications</li>
                <li>Use background music or white noise if it helps you focus</li>
              </ul>
            </div>

            <div className="strategy-section">
              <h3>Learning Techniques</h3>
              <ul>
                <li>Use active recall instead of passive reading</li>
                <li>Create mind maps to visualize connections between concepts</li>
                <li>Teach concepts to others to reinforce your understanding</li>
                <li>Practice spaced repetition for long-term retention</li>
              </ul>
            </div>

            <div className="strategy-section">
              <h3>Health & Wellness</h3>
              <ul>
                <li>Get 7-9 hours of quality sleep each night</li>
                <li>Exercise regularly to improve cognitive function</li>
                <li>Eat nutritious meals to fuel your brain</li>
                <li>Stay hydrated throughout your study sessions</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="motivation-section">
          <div className="motivation-card">
            <h2>Remember</h2>
            <p>
              Success in studying isn't about perfection—it's about consistency, 
              persistence, and finding what works best for you. Every small step 
              forward is progress worth celebrating.
            </p>
            <div className="quote">
              "The expert in anything was once a beginner."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tips;