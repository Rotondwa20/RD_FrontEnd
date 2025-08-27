import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './Authentication/pages/Login';
import Register from './Authentication/pages/Register';
import Home from './customerDashboard/Home';
import ViewCars from './customerDashboard/CarRenter/ViewCars';
import Profile from './customerDashboard/CarRenter/Profile';
import logo from "../src/Assets/logo.png"; 
import OwnerHome from './customerDashboard/CarOwner/OwnerHome';
import AdmimDashboard from '../src/adminDashboard/pages/AdminDashboard'; 
import AddNewCar from './customerDashboard/CarOwner/AddNewCar';
import Location from './customerDashboard/Location/Location';
import ManageCars from './adminDashboard/pages/manageCars';
import Maintenance from './adminDashboard/pages/Maintenance';
import AddMaintenance from './adminDashboard/pages/AddMaintenance';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Register" element={<Register />}/>
      <Route path="/ViewCars" element={<ViewCars />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/OwnerHome" element={<OwnerHome />} />
      <Route path="/AdminDashboard" element={<AdmimDashboard />} />
  <Route path="/ManageCars" element={<ManageCars />} />
  <Route path="/Maintenance" element={<Maintenance />} />
      <Route path="/AddNewCar" element={<AddNewCar />} />
      <Route path="/AddMaintenance" element={<AddMaintenance />} />
      <Route path="/Location" element={<Location />} />
      {/* Add other routes as needed */}
    </Routes>
  );
}

export default App;
