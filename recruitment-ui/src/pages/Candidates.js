import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [skill, setSkill] = useState('');
  const [exp, setExp] = useState('');

  useEffect(() => { loadAll(); }, []);

  const loadAll = () => {
    apiService.getCandidates().then(res => setCandidates(res.data));
    setSkill(''); setExp('');
  };

  const handleUpdate = (id, status) => {
    apiService.updateStatus(id, status).then(() => loadAll());
  };

  const filterSkill = () => {
    if (skill) apiService.filterBySkill(skill).then(res => setCandidates(res.data));
  };

  const filterExp = () => {
    if (exp) apiService.filterByExperience(exp).then(res => setCandidates(res.data));
  };

  return (
    <div>
      <h1>Candidate Management</h1>
      <div className="card" style={{display: 'flex', alignItems: 'center'}}>
        <input type="text" placeholder="Search Skill" value={skill} style={{width: '200px', margin: '0 10px'}} 
          onChange={(e) => setSkill(e.target.value)} onKeyUp={(e) => e.key === 'Enter' && filterSkill()} />
        <button onClick={filterSkill} className="btn-primary">Filter Skill</button>

        <input type="number" placeholder="Min Experience" value={exp} style={{width: '150px', margin: '0 10px'}} 
          onChange={(e) => setExp(e.target.value)} />
        <button onClick={filterExp} className="btn-primary">Filter Exp</button>

        <button onClick={loadAll} className="btn-clear">Clear Filters</button>
      </div>

      <table>
        <thead>
          <tr><th>Name</th><th>Skills</th><th>Exp</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {candidates.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td><td>{c.skills}</td><td>{c.experience}</td>
              <td><strong>{c.status}</strong></td>
              <td>
                <button onClick={() => handleUpdate(c.id, "Shortlisted")} className="btn-success">Shortlist</button>
                <button onClick={() => handleUpdate(c.id, "Rejected")} className="btn-danger">Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Candidates;