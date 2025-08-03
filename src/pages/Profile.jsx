import React from "react";

function Profile() {
  // Demo user info
  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  };

  return (
    <div className="profile">
      <h1>Your Profile</h1>
      <img src={user.avatar} alt="avatar" className="profile-avatar" />
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <button className="logout-btn">Logout</button>
    </div>
  );
}

export default Profile; 