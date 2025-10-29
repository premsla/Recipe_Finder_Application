import { useState } from 'react';
import { FiSearch, FiClock, FiZap } from 'react-icons/fi';

const MOOD_OPTIONS = [
  { id: 'spicy', label: '🌶 Spicy' },
  { id: 'healthy', label: '🥗 Healthy' },
  { id: 'comfort', label: '🍲 Comfort' },
  { id: 'dessert', label: '🍰 Dessert' },
  { id: 'quick', label: '⚡ Quick' },
];

const TIME_OPTIONS = [
  { id: 'quick', label: '⚡ < 30 mins' },
  { id: 'medium', label: '⏱ 30-60 mins' },
  { id: 'slow', label: '🍳 > 60 mins' },
];

export default function RecipeSearch({ onSearch }) {
  const [ingredients, setIngredients] = useState('');
  const [time, setTime] = useState('');
  const [mood, setMood] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!ingredients.trim()) {
      setError('Please enter at least one ingredient');
      return;
    }
    
    setError('');
    onSearch({
      ingredients: ingredients.trim(),
      time,
      mood,
    });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
        Smart Recipe Finder
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Ingredients Input */}
        <div>
          <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700 mb-1">
            What ingredients do you have? 🥕
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              name="ingredients"
              id="ingredients"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-3 border"
              placeholder="e.g., chicken, rice, tomatoes..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            How much time do you have? ⏱
          </label>
          <div className="grid grid-cols-3 gap-3">
            {TIME_OPTIONS.map((option) => (
              <div key={option.id} className="flex items-center">
                <input
                  id={`time-${option.id}`}
                  name="time"
                  type="radio"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  checked={time === option.id}
                  onChange={() => setTime(option.id)}
                />
                <label htmlFor={`time-${option.id}`} className="ml-2 block text-sm text-gray-700">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Mood Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What are you in the mood for? 😋
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {MOOD_OPTIONS.map((option) => (
              <div key={option.id} className="flex items-center">
                <input
                  id={`mood-${option.id}`}
                  name="mood"
                  type="radio"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  checked={mood === option.id}
                  onChange={() => setMood(option.id)}
                />
                <label htmlFor={`mood-${option.id}`} className="ml-2 block text-sm text-gray-700">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            Find Recipes
          </button>
        </div>
      </form>
    </div>
  );
}
