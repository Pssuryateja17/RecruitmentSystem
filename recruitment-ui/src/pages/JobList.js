import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';

const JobList = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    apiService.getJobs().then(res => setJobs(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Active Job Postings</h1>
      {jobs.length > 0 ? (
        jobs.map(job => (
          <div key={job.id} className="card">
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <p><strong>Location:</strong> {job.location} | <strong>Type:</strong> {job.type}</p>
          </div>
        ))
      ) : <p>No jobs posted yet.</p>}
    </div>
  );
};

export default JobList;