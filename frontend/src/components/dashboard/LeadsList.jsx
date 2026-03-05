import React from 'react';
import '../../styles/leadsList.css';

const LeadsList = ({ leads, setLeads }) => {

  const handleStatusChange = (id, newStatus) => {
    const updatedLeads = leads.map((lead) =>
      lead.id === id ? { ...lead, status: newStatus } : lead
    );

    setLeads(updatedLeads);
  };

  return (
    <div className="leads-list-container">
      <h2 className="leads-title">Leads ({leads.length})</h2>

      {leads.length === 0 ? (
        <p className="no-leads">No leads found</p>
      ) : (
        <div className="leads-table-wrapper">
          <table className="leads-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Created At</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>

                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusChange(lead.id, e.target.value)
                      }
                      className="status-dropdown"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Converted">Converted</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </td>

                  <td>{lead.createdAt}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default LeadsList;