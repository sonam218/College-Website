import React from 'react';
import '../style/Home.css'
import banner from '../assets/banner.jpg'
const Home = () => {
  return (
    <div className="home">
      <header className="home-header">
        <img src={banner} alt="College Banner" className="banner-img" />
        <h1>Welcome to MGC College</h1>
        <p>Your future begins here...</p>
      </header>
    </div>
  );
}

export default Home;
