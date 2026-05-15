import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalJobs: 0, totalCandidates: 0, shortlisted: 0, rejected: 0 });

  useEffect(() => {
    apiService.getAnalytics().then(res => setStats(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>HR Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-box"><h3>Total Jobs</h3><h2>{stats.totalJobs}</h2></div>
        <div className="stat-box"><h3>Applicants</h3><h2>{stats.totalCandidates}</h2></div>
        <div className="stat-box" style={{borderColor: 'var(--success)'}}><h3>Shortlisted</h3><h2>{stats.shortlisted}</h2></div>
        <div className="stat-box" style={{borderColor: 'var(--danger)'}}><h3>Rejected</h3><h2>{stats.rejected}</h2></div>
      </div>
    </div>
  );
};

export default Dashboard;