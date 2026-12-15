import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

function ProfilePage() {
  const { email, token } = useAuth();
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTodos() {
      try {
        const response = await fetch('/api/tasks?limit=100', {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch todo statistics');
        }

        const data = await response.json();
        setTodos(data.tasks);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (token) {
      fetchTodos();
    }
  }, [token]);

  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (todo) => todo.isCompleted
  ).length;

  const activeTodos = totalTodos - completedTodos;
  const completionPercentage =
  totalTodos === 0
    ? 0
    : Math.round((completedTodos / totalTodos) * 100);

  return (
    <div>
      <h1>User Profile</h1>

      <h2>User Information</h2>
      <p>Email: {email}</p>

      <h2>Todo Statistics</h2>

      {isLoading && <p>Loading statistics...</p>}

      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <ul>
          <li>Total Todos: {totalTodos}</li>
          <li>Completed Todos: {completedTodos}</li>
          <li>Active Todos: {activeTodos}</li>
          <li>Completion Percentage: {completionPercentage}%</li>
        </ul>
      )}
    </div>
  );
}

export default ProfilePage;