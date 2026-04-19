import React from 'react';
import UserCard from './UserCard';

function UserList({ users }) {
  return (
    <div className="list-container">
      <h2 className="list-title">
        Users <span className="count-badge">{users.length}</span>
      </h2>
      <div className="cards-grid">
        {/* Har user ke liye ek UserCard render karo */}
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UserList;