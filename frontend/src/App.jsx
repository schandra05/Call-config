import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import DashboardLayout from './components/dashboard/dashbordlayout';
import './Styles/global.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState('');
  const [leads, setLeads] = useState([]);

  // Load leads from localStorage when app starts
  useEffect(() => {
    const savedLeads = localStorage.getItem('leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    }
  }, []);

  // Save leads whenever they change
  useEffect(() => {
    localStorage.setItem('leads', JSON.stringify(leads));
  }, [leads]);

  const handleLoginSuccess = (username) => {
    setLoggedInUser(username);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser('');
    // DO NOT clear leads here
  };

  return (
    <>
      {!isLoggedIn ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <DashboardLayout
          loggedInUser={loggedInUser}
          leads={leads}
          setLeads={setLeads}
          onLogout={handleLogout}
        />
      )}
    </>
  );
};

export default App;