import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { News } from './components/News'; // Moved up
import { Services } from './components/Services';
import { Impact } from './components/Impact';
import { Donation } from './components/Donation'; // This is now Quick Donate
import { Projects } from './components/Projects';
import { Trust } from './components/Trust'; // New component
import { Footer } from './components/Footer';
import { FloatingDonate } from './components/FloatingDonate';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        {/* News moved to 2nd position to leverage high engagement and reduce bounce rate */}
        <News />
        <Services />
        <Impact />
        {/* Quick Donate inserted here as the first donation call to action */}
        <Donation />
        <Projects />
        <Trust />
      </main>
      <Footer />
      <FloatingDonate />
    </div>
  );
};

export default App;