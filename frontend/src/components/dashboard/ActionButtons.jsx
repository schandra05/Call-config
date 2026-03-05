import React from 'react';
import '../../Styles/dashboard.css';

const ActionButtons = ({
  showAddLeadForm,
  showLeadsList,
  setShowAddLeadForm,
  setShowLeadsList
}) => {
  return (
    <>
      <button
        className={`action-btn ${showAddLeadForm ? 'active-btn' : ''}`}
        onClick={() => {
          setShowAddLeadForm(!showAddLeadForm);
          setShowLeadsList(false);
        }}
      >
        {showAddLeadForm ? 'Cancel' : 'Add Leads'}
      </button>

      <button
        className={`action-btn outline-btn ${showLeadsList ? 'active-outline' : ''}`}
        onClick={() => {
          setShowLeadsList(!showLeadsList);
          setShowAddLeadForm(false);
        }}
      >
        {showLeadsList ? 'Hide Leads' : 'Show Leads'}
      </button>
    </>
  );
};

export default ActionButtons;