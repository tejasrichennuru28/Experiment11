import React from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard(){

return(

<div>

<h1>Dashboard</h1>

<LocalUserList/>

<UserList/>

<FakePostList/>

</div>

);

}

export default Dashboard;