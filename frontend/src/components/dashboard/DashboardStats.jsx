import React from 'react';

const DashboardStats = ({ leads }) => {
  const newLeads = leads.filter(l => l.status === 'New').length;
  const converted = leads.filter(l => l.status === 'Converted').length;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total Leads: {leads.length}</p>
      <p>New Leads: {newLeads}</p>
      <p>Converted: {converted}</p>
    </div>
  );
};

export default DashboardStats;