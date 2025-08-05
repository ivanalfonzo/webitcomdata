import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { mockData } from "./mock";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Inicio", path: "/" },
    { name: "Nosotros", path: "/nosotros" },
    { name: "Portafolio", path: "/portafolio" },
    { name: "Contacto", path: "/contacto" }
  ];

  return (
    <header className={`dark-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo-container">
          <div className="logo">
            <h2 className="heading-2" style={{ color: 'var(--brand-primary)' }}>
              {mockData.company.name}
            </h2>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="dark-nav desktop-nav">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`dark-nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        {navigation.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <style jsx>{`
        .dark-header {
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-subtle);
          padding: 16px 7.6923%;
          position: fixed;
          top: 0;
          width: 100%;
          height: 80px;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .dark-header.scrolled {
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(10px);
          border-bottom-color: var(--border-medium);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1400px;
          margin: 0 auto;
          height: 100%;
        }

        .logo-container {
          text-decoration: none;
          display: flex;
          align-items: center;
        }

        .logo h2 {
          margin: 0;
          transition: all 0.3s ease;
        }

        .logo h2:hover {
          transform: scale(1.05);
        }

        .dark-nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .desktop-nav {
          display: flex;
        }

        .dark-nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 18px;
          font-weight: 400;
          transition: all 0.3s ease;
          position: relative;
        }

        .dark-nav-link:hover {
          color: var(--text-primary);
        }

        .dark-nav-link.active {
          color: var(--brand-active);
        }

        .dark-nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--brand-primary);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 8px;
          transition: all 0.3s ease;
        }

        .mobile-menu-btn:hover {
          color: var(--brand-primary);
          transform: scale(1.1);
        }

        .mobile-nav {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: rgba(0, 0, 0, 0.98);
          backdrop-filter: blur(10px);
          border-top: 1px solid var(--border-subtle);
          padding: 20px 7.6923%;
          flex-direction: column;
          gap: 20px;
          transform: translateY(-100%);
          opacity: 0;
          transition: all 0.3s ease;
        }

        .mobile-nav.open {
          display: flex;
          transform: translateY(0);
          opacity: 1;
        }

        .mobile-nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 18px;
          font-weight: 400;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-subtle);
          transition: all 0.3s ease;
        }

        .mobile-nav-link:hover {
          color: var(--text-primary);
          padding-left: 10px;
        }

        .mobile-nav-link.active {
          color: var(--brand-primary);
          border-bottom-color: var(--brand-primary);
        }

        @media (max-width: 768px) {
          .dark-header {
            padding: 16px 20px;
            height: 70px;
          }

          .desktop-nav {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .mobile-nav {
            padding: 20px 20px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;