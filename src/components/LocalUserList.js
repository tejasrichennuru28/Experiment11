import React, { useState, useEffect } from "react";

function LocalUserList() {

const [users, setUsers] = useState([]);

useEffect(() => {
fetch("/users.json")
.then(res => res.json())
.then(data => setUsers(data));
}, []);

return (
<div>
<h2>Local Users</h2>

{users.map(user => (
<div key={user.id}>
<p>Name: {user.name}</p>
<p>Email: {user.email}</p>
<p>Phone: {user.phone}</p>
</div>
))}

</div>
);

}

export default LocalUserList;