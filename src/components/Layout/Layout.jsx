import React from 'react';
import './Layout.css';
import Navbar from '../navbar/navbar';

const Layout = ({ children, setShowLogin }) => {
  return (
    <div className="layout">
      <Navbar setShowLogin={setShowLogin} />
      <main className="layout-content">
        <div className="app">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
