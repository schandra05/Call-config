import React, { useState, useEffect } from 'react';
import Header from './Header';
import SearchBar from './SearchBar';
import ActionButtons from './ActionButtons';
import LeadForm from './Leadform';
import LeadsList from './LeadsList';
import axios from "axios";
import DashboardStats from './DashboardStats';
import Navbar from "./Navbar";
import DashboardCards from "./DashboardCards";
import '../../styles/dashboard.css';

const DashboardLayout = ({ loggedInUser, leads, setLeads, onLogout }) => {
  const [showAddLeadForm, setShowAddLeadForm] = useState(false);
  const [showLeadsList, setShowLeadsList] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Load leads from localStorage when dashboard loads
  
useEffect(() => {
  const token = localStorage.getItem("token");

  axios
    .get("http://127.0.0.1:8080/api/v1/leads", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setLeads(res.data);
    })
    .catch((err) => {
      console.error("Error loading leads:", err);
    });
}, []);

  const filteredLeads = leads.filter((lead) => {
  const name = (lead.name || "").toLowerCase();
  const phone = (lead.phone || "").toLowerCase();
  const query = (searchQuery || "").toLowerCase();

  return name.includes(query) || phone.includes(query);
});

  return (
    <div className="dashboard-container">
      <Header loggedInUser={loggedInUser} onLogout={onLogout} />

      <main className="dashboard-main">
        <div className="dashboard-content">

          <div className="search-section">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          <div className="action-buttons">
            <ActionButtons
              showAddLeadForm={showAddLeadForm}
              showLeadsList={showLeadsList}
              setShowAddLeadForm={setShowAddLeadForm}
              setShowLeadsList={setShowLeadsList}
            />
          </div>

          <div className="content-area">

            {showAddLeadForm && (
              <LeadForm leads={leads} setLeads={setLeads} />
            )}

            {showLeadsList && (
              <LeadsList leads={filteredLeads} setLeads={setLeads} />
            )}

            {!showAddLeadForm && !showLeadsList && (
              <DashboardStats leads={leads} />
            )}

          </div>

        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;