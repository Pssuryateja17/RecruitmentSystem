import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';

const Apply = () => {
  const [jobs, setJobs] = useState([]);
  const [candidate, setCandidate] = useState({ name: '', email: '', skills: '', experience: '', jobId: '' });

  useEffect(() => {
    apiService.getJobs().then(res => setJobs(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    apiService.apply(candidate).then(() => {
      alert("Application Submitted!");
      setCandidate({ name: '', email: '', skills: '', experience: '', jobId: '' });
      e.target.reset();
    }).catch(err => alert("Error applying"));
  };

  return (
    <div className="card" style={{maxWidth: '600px'}}>
      <h2>Candidate Application</h2>
      <form onSubmit={handleSubmit}>
        <select required onChange={(e) => setCandidate({...candidate, jobId: e.target.value})}>
          <option value="">Select a Job</option>
          {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
        <input type="text" placeholder="Full Name" required onChange={(e) => setCandidate({...candidate, name: e.target.value})} />
        <input type="email" placeholder="Email" required onChange={(e) => setCandidate({...candidate, email: e.target.value})} />
        <input type="text" placeholder="Skills (e.g. Java, React)" required onChange={(e) => setCandidate({...candidate, skills: e.target.value})} />
        <input type="number" placeholder="Years of Experience" required onChange={(e) => setCandidate({...candidate, experience: e.target.value})} />
        <button type="submit" className="btn-primary">Submit Application</button>
      </form>
    </div>
  );
};

export default Apply;