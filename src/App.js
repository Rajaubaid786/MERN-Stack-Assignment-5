import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import './App.css';

function App() {
  // Fetched users array
  const [users, setUsers] = useState([]);
  // Loading state — true jab data aa raha ho
  const [loading, setLoading] = useState(true);
  // Error state — kuch galat ho jaye to
  const [error, setError] = useState(null);

  // useEffect — component pehli baar load ho to API call karo
  useEffect(() => {
    fetchUsers();
  }, []); // [] matlab sirf ek baar chalao — jab app load ho

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      // Axios se API call
      const axios = await import('axios');
      const response = await axios.default.get('https://jsonplaceholder.typicode.com/users');
      
      setUsers(response.data); // data state mein save karo
    } catch (err) {
      setError('Failed to fetch users. Please try again.'); // error state set karo
    } finally {
      setLoading(false); // loading band karo — chahe success ho ya error
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Public API Data Viewer</h1>
        <p className="subtitle">Live data from JSONPlaceholder API</p>
        <button className="refresh-btn" onClick={fetchUsers}>
          Refresh Data
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="status-box loading">
          <div className="spinner"></div>
          <p>Fetching users...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="status-box error">
          <p>❌ {error}</p>
          <button onClick={fetchUsers}>Try Again</button>
        </div>
      )}

      {/* Data — sirf tab dikhao jab loading nahi aur error nahi */}
      {!loading && !error && <UserList users={users} />}
    </div>
  );
}

export default App;