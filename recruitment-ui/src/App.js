import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import JobList from './pages/JobList';
import AddJob from './pages/AddJob';
import Apply from './pages/Apply';
import Candidates from './pages/Candidates';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/add-job" element={<AddJob />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/candidates" element={<Candidates />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;