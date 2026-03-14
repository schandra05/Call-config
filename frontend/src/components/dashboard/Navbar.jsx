import React from "react";
import ProfileMenu from "./ProfileMenu";

const Navbar = ({ email, logout }) => {

return (

<div className="navbar">

<h2 className="logo">📞 Call Tracker</h2>

<ProfileMenu email={email} logout={logout} />

</div>

);

};

export default Navbar;