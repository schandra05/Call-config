import React from 'react';
import '../../styles/header.css';
const Header = ({ loggedInUser, onLogout }) => {
  return (
    <header className="dashboard-header">
      <h1>📞 Call Tracker</h1>
      <div>
        {loggedInUser} | 
        <button onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Header;