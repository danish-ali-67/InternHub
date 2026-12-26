import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from "./components/ProtectedRoute";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Internships from "./pages/Internships";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InternshipDetails from "./pages/InternshipDetails";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import RecruiterApplicants from './pages/RecruiterApplicants';
import Profile from "./pages/Profile";

function App() { 
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/internships"
          element={<Internships />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/internships/:id"
          element={<InternshipDetails />}
        />

        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute allowedRole="student">
              <Dashboard />
            </ProtectedRoute>
          }  // Add a route AND it is protected dashboard
        />
        <Route
          path="/recruiter/dashboard"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/applicants"
          element={
            <ProtectedRoute allowedRole="recruiter">
               <RecruiterApplicants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
          <ProtectedRoute allowedRole="student">
            <Profile />
          </ProtectedRoute>
         }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;