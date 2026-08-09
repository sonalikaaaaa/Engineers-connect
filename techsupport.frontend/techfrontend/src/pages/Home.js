/*import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '1rem' }}>
      <h1>Welcome to TechSupport</h1>
      <p>This app manages mechanical engineers.</p>
    </div>
  );
};

export default Home;
*/
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1>Looking for an all-in-one solution for your broken or damaged electronic gadgets?</h1>
        <p>Here's the solution! Dive in and contact an engineer right away!</p>
        <Link to="/our-team" className="contact-link">Contact Us</Link>
      </div>
    </div>
  );
};

export default Home;
