import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import LandingPage from './components/LandingPage';
import RecipePage from './components/RecipePage';
import './index.css';

function App() {
  // App-wide state can be managed here if needed
  const [favorites, setFavorites] = useState(() => {
    // Initialize favorites from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('favoriteRecipes');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/recipe" element={<RecipePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
