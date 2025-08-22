// src/components/Layout/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  
  if (!user) {
    return null; // Don't render anything if the user is not logged in
  }

  const role = user.role?.toLowerCase();

  const commonLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'Leads', path: '/leads' },
    { name: 'Clients', path: '/clients' },
    { name: 'Profile', path: '/profile' },
  ];

  const adminLinks = [
    ...commonLinks,
    { name: 'Analytics', path: '/analytics' },
    { name: 'Agents', path: '/agents' },
  ];
  
  const managerLinks = [
    ...commonLinks,
    { name: 'Analytics', path: '/analytics' },
  ];
  
  const agentLinks = [
    ...commonLinks,
  ];

  let navLinks;
  switch (role) {
    case 'admin':
      navLinks = adminLinks;
      break;
    case 'manager':
      navLinks = managerLinks;
      break;
    case 'agent':
      navLinks = agentLinks;
      break;
    default:
      navLinks = commonLinks;
  }

  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="text-xl font-bold mb-6">CRM Dashboard</div>
      <nav>
        <ul>
          {navLinks.map((link) => (
            <li key={link.name} className="mb-2">
              <NavLink 
                to={link.path} 
                className={({ isActive }) => 
                  `block py-2.5 px-4 rounded transition duration-200 
                   ${isActive ? 'bg-gray-700' : 'hover:bg-gray-700'}`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;