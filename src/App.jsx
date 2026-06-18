import { useState, useEffect } from 'react';
import './App.css';

function UserCard({ user }) {
  return (
    <div>
      <p>
        {user.name} - {user.email}
      </p>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setTimeout(() => {
        setUsers(data);
        setLoading(false);
      }, 1000)
     
    }

    fetchUsers();
  }, []);

  
  return (
    <div>
      {isLoading ? "Loading..." : users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
        />
      ))}
    </div>
  );
}