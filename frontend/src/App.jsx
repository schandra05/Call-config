import React, { useState } from 'react';
import './App.css';

const API_BASE_URL = "http://127.0.0.1:8080/api/v1";

const CallTracker = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loggedInUser, setLoggedInUser] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  // Dashboard state
  const [leads, setLeads] = useState([]);
  const [showAddLeadForm, setShowAddLeadForm] = useState(false);
  const [showLeadsList, setShowLeadsList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Lead form state
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadStatus, setLeadStatus] = useState('New');

  const validateInputs = () => {
    setEmailError('');
    setPasswordError('');

    const email = username.trim().toLowerCase();
    const pwd = password.trim();

    if (!email.endsWith('@gmail.com')) {
      setEmailError('Only @gmail.com emails are allowed');
      return null;
    }
    if (pwd.length === 0) {
      setPasswordError('Password cannot be empty');
      return null;
    }
    return { email, pwd };
  };

  const handleRegister = async () => {
    const values = validateInputs();
    if (!values) return;

    const { email, pwd } = values;

    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password: pwd,
          name: email.split("@")[0],
          role: "agent"
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.detail || "Regstration failed");
        return;
      }

      alert("Registration successful! Now click Login.");
    } catch (err) {
      setPasswordError("Backend not reachable. Is FastAPI running on 8080?");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const values = validateInputs();
    if (!values) return;

    const { email, pwd } = values;

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pwd }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.detail || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      setLoggedInUser(data.name || email.split("@")[0]);
      setIsLoggedIn(true);
    } catch (err) {
      setPasswordError("Backend not reachable. Is FastAPI running on 8080?");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setLoggedInUser('');
    setShowDropdown(false);

    setLeads([]);
    setShowAddLeadForm(false);
    setShowLeadsList(false);
    setSearchQuery('');

    localStorage.removeItem("token");
    localStorage.removeItem("role");
  };

  // ✅ NEW: fetch leads from backend
  const fetchLeadsFromBackend = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login again.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.detail || "Failed to fetch leads");
        return;
      }

      // Expecting list of leads from backend
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      alert("Backend not reachable");
    }
  };

  // ✅ UPDATED: Add lead calls backend (stores in Firestore)
  const handleAddLead = async (e) => {
    e.preventDefault();

    if (!leadName.trim() || !leadPhone.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login again.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: leadName.trim(),
          phone: leadPhone.trim(),
          status: leadStatus,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.detail || "Failed to save lead");
        return;
      }

      // Update UI list immediately (also stored in Firestore)
      const newLead = {
        id: data.id || Date.now().toString(),
        name: leadName.trim(),
        phone: leadPhone.trim(),
        status: leadStatus,
        createdAt: data.createdAt || new Date().toLocaleString(),
      };

      setLeads((prev) => [...prev, newLead]);

      setLeadName('');
      setLeadPhone('');
      setLeadStatus('New');

      setShowAddLeadForm(false);
      setShowLeadsList(true);
    } catch (err) {
      alert("Backend not reachable");
    }
  };

  const filteredLeads = leads.filter(lead =>
    (lead.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (lead.phone || "").includes(searchQuery)
  );

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-content">
          <div className="login-header">
            <div className="logo">📞</div>
            <h1 className="app-title">Call Tracker</h1>
            <p className="welcome-text">Welcome</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username / Email</label>
              <input
                type="email"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setEmailError('');
                }}
                placeholder="Enter your @gmail.com email"
                required
              />
              {emailError && <span className="error-text">{emailError}</span>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError('');
                }}
                placeholder="Enter your password"
                required
              />
              {passwordError && <span className="error-text">{passwordError}</span>}
            </div>

            <button type="submit" className="login-button">Login</button>

            <button
              type="button"
              className="login-button"
              style={{ marginTop: "10px", backgroundColor: "#4CAF50" }}
              onClick={handleRegister}
            >
              Register
            </button>
          </form>

          <div className="info-sections">
            <div className="info-card">
              <h3>About Us</h3>
              <p>One strange Saturday Loki asked us to work on a project. He gave the idea of working on a Call Tracking application — that's how this was born.</p>
            </div>

            <div className="info-card">
              <h3>Contact Us</h3>
              <p>Don't you dare to call this number <strong>+1 (123) 456-7890</strong></p>
              <p>Or don't try to reach us at <strong>team1@cta.com</strong></p>
            </div>

            <div className="info-card">
              <h3>Our Team</h3>
              <p><strong>Me – Frontend Developer:</strong> Shruthi</p>
              <p><strong>Team Lead:</strong> Abhilash</p>
              <p><strong>Team Life:</strong> Surya</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <span className="header-logo">📞</span>
          <h1>Call Tracker Application</h1>
        </div>
        <div className="header-right">
          <div className="user-menu">
            <button
              className="user-button"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {loggedInUser} ▼
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="Search by name or phone number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="action-buttons">
            <button
              className="action-btn add-btn"
              onClick={() => {
                setShowAddLeadForm(!showAddLeadForm);
                setShowLeadsList(false);
              }}
            >
              {showAddLeadForm ? 'Cancel' : 'Add Leads'}
            </button>

            <button
              className="action-btn show-btn"
              onClick={async () => {
                const next = !showLeadsList;
                setShowLeadsList(next);
                setShowAddLeadForm(false);

                // ✅ When opening leads list, pull latest from backend
                if (next) {
                  await fetchLeadsFromBackend();
                }
              }}
            >
              {showLeadsList ? 'Hide Leads' : 'Show Leads'}
            </button>
          </div>

          <div className="content-area">
            {showAddLeadForm && (
              <div className="lead-form-container">
                <h2>Add New Lead</h2>
                <form onSubmit={handleAddLead} className="lead-form">
                  <div className="form-group">
                    <label>Lead Name</label>
                    <input
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Enter lead name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Lead Status</label>
                    <select
                      value={leadStatus}
                      onChange={(e) => setLeadStatus(e.target.value)}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Converted">Converted</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <button type="submit" className="submit-btn">Add Lead</button>
                </form>
              </div>
            )}

            {showLeadsList && (
              <div className="leads-list-container">
                <h2>Leads ({filteredLeads.length})</h2>
                {filteredLeads.length === 0 ? (
                  <p className="no-leads">No leads found. Add some leads to get started!</p>
                ) : (
                  <div className="leads-table-wrapper">
                    <table className="leads-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Phone Number</th>
                          <th>Status</th>
                          <th>Created At</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLeads.map(lead => (
                          <tr key={lead.id}>
                            <td>{lead.name}</td>
                            <td>{lead.phone}</td>
                            <td>
                              <span className={`status-badge status-${String(lead.status || "").toLowerCase()}`}>
                                {lead.status}
                              </span>
                            </td>
                            <td>{lead.createdAt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {!showAddLeadForm && !showLeadsList && (
              <div className="welcome-dashboard">
                <h2>Welcome to Call Tracker Dashboard</h2>
                <p>Use the buttons above to add or view your leads.</p>
                <div className="dashboard-stats">
                  <div className="stat-card">
                    <h3>{leads.length}</h3>
                    <p>Total Leads</p>
                  </div>
                  <div className="stat-card">
                    <h3>{leads.filter(l => l.status === 'New').length}</h3>
                    <p>New Leads</p>
                  </div>
                  <div className="stat-card">
                    <h3>{leads.filter(l => l.status === 'Converted').length}</h3>
                    <p>Converted</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CallTracker;