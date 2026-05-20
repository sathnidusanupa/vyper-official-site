import React from 'react';
import HeroSection from '../components/HeroSection';
import ContentFeed from '../components/ContentFeed';
import SocialCTA from '../components/SocialCTA';
import SkillsSection from '../components/SkillsSection';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <SocialCTA />
      <SkillsSection />
      <ContentFeed />
    </div>
  );
};

export default HomePage;
