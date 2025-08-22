// src/components/Layout/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full text-center py-4 text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
      © {new Date().getFullYear()} Real Estate CRM. All rights reserved.
    </footer>
  );
};

export default Footer;