import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../pagescss/Profile.css";

const API_URL = "http://localhost:8080/rideloopdb/profiles";

const Profile = () => {
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userID = loggedInUser?.userID;
  const username = loggedInUser?.username;

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!userID) return;

    const fetchProfileById = async () => {
      try {
        const res = await axios.get(`${API_URL}/${userID}`);
        const profileData = {
          ...res.data,
          address: res.data.address || { streetName: "", suburb: "", province: "", zipCode: "" },
        };
        setProfile(profileData);
      } catch (err) {
        console.error("Error fetching profile by ID:", err);
      }
    };

    fetchProfileById();
  }, [userID]);

  const handleEditClick = () => {
    if (profile) navigate("/editprofile", { state: { profileID: userID, profile } });
  };

  if (!loggedInUser) return <p>User not logged in.</p>;
  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="layout">
      <aside className="sidebar">
        <img src="/logo.png" alt="Logo" className="logo" />
        <nav>
          <ul>
            <li><a className="sidebar-link" href="/dashboard">Dashboard</a></li>
            <li><a className="sidebar-link" href="/profile">Profile</a></li>
            <li><a className="sidebar-link" href="/settings">Settings</a></li>
          </ul>
        </nav>
        <button className="logout-button" onClick={() => {
          localStorage.removeItem("loggedInUser");
          navigate("/login");
        }}>Logout</button>
      </aside>

      <div className="main-content">
        <header className="top-header">
          <div className="search-container">
            <input className="search-bar" placeholder="Search..." />
            <i className="search-icon">🔍</i>
          </div>
          <div className="user-profile" onClick={handleEditClick}>
            {username || "User"}
          </div>
        </header>

        <div className="profile-container" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "20px" }}>
          {/* Profile Picture */}
          <img
            src={profile.profileImageBase64 ? `data:image/jpeg;base64,${profile.profileImageBase64}` : "/default-profile.png"}
            alt="Profile"
            style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover", marginBottom: "20px" }}
          />

          {/* Name */}
          <h2>{profile.firstName} {profile.lastName}</h2>

          {/* Address */}
          <p>
            {profile.address.streetName}, {profile.address.suburb}, {profile.address.province}, {profile.address.zipCode}
          </p>

          {/* Phone Number */}
          <p><strong>Phone:</strong> {profile.phoneNumber}</p>

          <button onClick={handleEditClick} style={{ marginTop: "15px", padding: "8px 16px", cursor: "pointer" }}>Edit Profile</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
