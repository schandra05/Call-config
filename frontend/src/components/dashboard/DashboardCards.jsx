import React from "react";

const DashboardCards = ({ leads }) => {

const total = leads.length;

const contacted =
leads.filter(l => l.status === "Contacted").length;

const lost =
leads.filter(l => l.status === "Lost").length;

return (

<div className="dashboard-cards">

<div className="card">
<h3>Total Leads</h3>
<p>{total}</p>
</div>

<div className="card">
<h3>Contacted</h3>
<p>{contacted}</p>
</div>

<div className="card">
<h3>Lost</h3>
<p>{lost}</p>
</div>

</div>

);

};

export default DashboardCards;