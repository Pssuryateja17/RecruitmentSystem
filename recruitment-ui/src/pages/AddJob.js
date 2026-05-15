import React, { useState } from 'react';
import apiService from '../services/apiService';
import { useNavigate } from 'react-router-dom';

const AddJob = () => {
  const [job, setJob] = useState({ title: '', description: '', location: '', type: 'Full-time' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    apiService.postJob(job).then(() => {
      alert("Job Posted Successfully!");
      navigate('/jobs');
    }).catch(err => alert("Error posting job"));
  };

  return (
    <div className="card" style={{maxWidth: '600px'}}>
      <h2>Post a New Job</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Job Title" required onChange={(e) => setJob({...job, title: e.target.value})} />
        <textarea placeholder="Job Description" rows="4" required onChange={(e) => setJob({...job, description: e.target.value})} />
        <input type="text" placeholder="Location" required onChange={(e) => setJob({...job, location: e.target.value})} />
        <select onChange={(e) => setJob({...job, type: e.target.value})}>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Remote">Remote</option>
        </select>
        <button type="submit" className="btn-primary">Create Job</button>
      </form>
    </div>
  );
};

export default AddJob;