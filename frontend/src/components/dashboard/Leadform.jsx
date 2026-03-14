import React, { useState } from "react";
import axios from "axios";
import "../../styles/leadForm.css";

const LeadForm = ({ leads, setLeads }) => {
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadStatus, setLeadStatus] = useState("New");

  const handleAddLead = async (e) => {
    e.preventDefault();

    const nameRegex = /^[A-Za-z ]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!nameRegex.test(leadName)) {
      alert("Name must contain only alphabets");
      return;
    }

    if (!phoneRegex.test(leadPhone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    const newLead = {
      name: leadName,
      phone: leadPhone,
      status: leadStatus,
      createdAt: new Date().toLocaleString()
    };

    try {
      // Get token stored after login
      const token = localStorage.getItem("token");

      // Backend URL from environment variable
      const API_URL = import.meta.env.VITE_API_URL;

      const response = await axios.post(
        `${API_URL}/api/v1/leads`,
        newLead,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const createdLead = response.data;

      setLeads([...leads, createdLead]);

      setLeadName("");
      setLeadPhone("");
      setLeadStatus("New");

    } catch (error) {
      console.error("Error saving lead:", error);
      alert("Failed to save lead");
    }
  };

  return (
    <form className="lead-form" onSubmit={handleAddLead}>
      <input
        className="lead-input"
        type="text"
        placeholder="Lead Name"
        value={leadName}
        onChange={(e) => {
          const value = e.target.value;
          if (/^[A-Za-z ]*$/.test(value)) {
            setLeadName(value);
          }
        }}
      />

      <input
        className="lead-input"
        type="text"
        placeholder="Phone Number"
        value={leadPhone}
        maxLength="10"
        onChange={(e) => {
          const value = e.target.value;
          if (/^[0-9]*$/.test(value)) {
            setLeadPhone(value);
          }
        }}
      />

      <select
        className="lead-select"
        value={leadStatus}
        onChange={(e) => setLeadStatus(e.target.value)}
      >
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Converted">Converted</option>
        <option value="Lost">Lost</option>
      </select>

      <button className="submit-btn" type="submit">
        Add Lead
      </button>
    </form>
  );
};

export default LeadForm;