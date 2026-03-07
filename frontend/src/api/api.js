import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8080/api/v1",
  headers: {
    "Content-Type": "application/json"
  }
});

export const createLead = (lead) => API.post("/leads", lead);
export const getLeads = () => API.get("/leads");