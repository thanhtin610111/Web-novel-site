import React from 'react';
import Navbar from './Header/NavBar.jsx';
import SecondaryNav from './Header/SecondaryNav';
import DiscordButton from './Header/DiscordButton';
import Footer from './Footer/Footer';
import './CSS/index.css'
const AppLayout = ({ children }) => {
  return (
    <div className="bg-gray-900 text-white">
      <Navbar />
      <SecondaryNav />
      <DiscordButton />
      
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22 viewBox=%220 0 40 40%22><rect width=%2240%22 height=%2240%22 fill=%22%23000%22/><circle cx=%2220%22 cy=%2220%22 r=%222%22 fill=%22%2300ff88%22 opacity=%220.5%22/></svg>')"}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
      
      <Footer />
    </div>
  );
};

export default AppLayout;