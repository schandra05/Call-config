import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import "./styles/global.css";

const App = () => {

const [isLoggedIn, setIsLoggedIn] = useState(false);
const [loggedInUser, setLoggedInUser] = useState("");
const [leads, setLeads] = useState([]);

useEffect(() => {
const savedLeads = localStorage.getItem("leads");
if (savedLeads) {
setLeads(JSON.parse(savedLeads));
}
}, []);

useEffect(() => {
localStorage.setItem("leads", JSON.stringify(leads));
}, [leads]);

const handleLoginSuccess = (email) => {
setLoggedInUser(email);
setIsLoggedIn(true);
};

const handleLogout = () => {
setIsLoggedIn(false);
setLoggedInUser("");
};

return (
<>
{!isLoggedIn ? ( <Login onLoginSuccess={handleLoginSuccess} />
) : ( <DashboardLayout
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
