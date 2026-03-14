import React, { useState } from "react";

const ProfileMenu = ({ email, logout }) => {

const [open, setOpen] = useState(false);

return (

<div className="profile-menu">

<div
className="profile-icon"
onClick={() => setOpen(!open)}
>
👤
</div>

{open && (

<div className="profile-dropdown">

<p>{email}</p>

<button onClick={logout}>
Logout
</button>

</div>

)}

</div>

);

};

export default ProfileMenu;