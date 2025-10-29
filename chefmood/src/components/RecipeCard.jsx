import { useState, useEffect } from 'react';
import { FiClock, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

export default function RecipeCard({ recipe }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [cookingTime, setCookingTime] = useState('');

  // Check if recipe is in favorites on component mount
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
    setIsFavorite(favorites.some((fav) => fav.idMeal === recipe.idMeal));
    
    // Generate a random cooking time if not provided
    if (!recipe.cookingTime) {
      const times = ['15 mins', '25 mins', '35 mins', '45 mins', '1 hour'];
      setCookingTime(times[Math.floor(Math.random() * times.length)]);
    } else {
      setCookingTime(recipe.cookingTime);
    }
  }, [recipe.idMeal]);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
    
    if (isFavorite) {
      const newFavorites = favorites.filter((fav) => fav.idMeal !== recipe.idMeal);
      localStorage.setItem('favoriteRecipes', JSON.stringify(newFavorites));
    } else {
      localStorage.setItem(
        'favoriteRecipes', 
        JSON.stringify([...favorites, { ...recipe, cookingTime }])
      );
    }
    
    setIsFavorite(!isFavorite);
  };

  const getMoodLabel = (mood) => {
    switch(mood) {
      case 'spicy': return '🌶 Spicy';
      case 'healthy': return '🥗 Healthy';
      case 'comfort': return '🍲 Comfort';
      case 'dessert': return '🍰 Dessert';
      case 'quick': return '⚡ Quick';
      default: return '';
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={recipe.strMealThumb || 'https://via.placeholder.com/300x200?text=No+Image'} 
          alt={recipe.strMeal}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
          }}
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all duration-200"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? (
            <FaHeart className="h-5 w-5 text-red-500" />
          ) : (
            <FiHeart className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {recipe.strMeal || 'Delicious Recipe'}
        </h3>
        
        <div className="mt-2 flex items-center text-sm text-gray-600">
          <FiClock className="flex-shrink-0 h-4 w-4 mr-1" />
          <span className="mr-3">{cookingTime}</span>
          
          {recipe.mood && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 ml-auto">
              {getMoodLabel(recipe.mood)}
            </span>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
          <a
            href={`/recipe/${recipe.idMeal || '1'}`}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              // Handle navigation programmatically if using react-router
              window.location.href = `/recipe/${recipe.idMeal || '1'}`;
            }}
          >
            View Recipe →
          </a>
          
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {recipe.strArea || 'International'}
          </span>
        </div>
      </div>
    </div>
  );
}
