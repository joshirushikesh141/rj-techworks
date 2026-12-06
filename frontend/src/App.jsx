import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import Technologies from './pages/Technologies';
import Industries from './pages/Industries';
import Team from './pages/Team';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Simple state router function
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'products':
        return <Products />;
      case 'technologies':
        return <Technologies />;
      case 'industries':
        return <Industries />;
      case 'team':
        return <Team />;
      case 'careers':
        return <Careers />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper">
      {/* Sticky Global Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page Area - Padding top handles the fixed navigation height */}
      <main style={{ minHeight: '80vh' }}>
        {renderPage()}
      </main>

      {/* Corporate Global Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Floating ScrollToTop helper button */}
      <ScrollToTop />
    </div>
  );
}
