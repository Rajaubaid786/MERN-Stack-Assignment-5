import React, { useState } from 'react';

function UserCard({ user }) {
  // Toggle for showing extra details
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card">
      {/* Avatar — name ka pehla letter */}
      <div className="avatar">
        {user.name.charAt(0)}
      </div>

      <div className="card-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-email">📧 {user.email}</p>
        <p className="user-city">📍 {user.address.city}</p>

        {/* Toggle button */}
        <button
          className="details-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Hide Details ▲' : 'Show Details ▼'}
        </button>

        {/* Extra details — sirf tab dikhao jab expanded true ho */}
        {expanded && (
          <div className="extra-details">
            <p>🏢 <strong>Company:</strong> {user.company.name}</p>
            <p>🌐 <strong>Website:</strong> {user.website}</p>
            <p>📞 <strong>Phone:</strong> {user.phone}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserCard;