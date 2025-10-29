import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FiClock, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { generateRecipe } from '../services/recipeService';

const RecipePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recipe, setRecipe] = useState(null);

  // Get parameters from URL
  const ingredients = searchParams.get('ingredients') || '';
  const mood = searchParams.get('mood') || '';
  const taste = searchParams.get('taste') || '';
  const time = searchParams.get('time') || '30';

  useEffect(() => {
    const fetchRecipe = async () => {
      if (!ingredients) {
        setError('No ingredients provided. Please go back and enter some ingredients.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        
        // Call the recipe service with user inputs
        const recipeData = await generateRecipe(
          ingredients.split(',').map(i => i.trim()).filter(Boolean),
          mood,
          taste,
          parseInt(time, 10) || 30
        );
        
        // If no recipe data was returned, show an error
        if (!recipeData) {
          throw new Error('Failed to generate recipe. Please try again.');
        }
        
        setRecipe(recipeData);
      } catch (error) {
        console.error('Error generating recipe:', error);
        setError(error.message || 'Failed to generate recipe. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipe();
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-indigo-600 rounded-full animate-spin"></div>
            <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl">👨‍🍳</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Cooking up something special...</h2>
          <p className="text-gray-600">Gathering the perfect ingredients for your {mood} {taste} meal!</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
          <div className="flex justify-center mb-4">
            <FiAlertCircle className="text-red-500 text-5xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Recipe Found</h2>
          <p className="text-gray-600 mb-6">We couldn't find a recipe with those ingredients. Try something else!</p>
          <button
            onClick={() => navigate('/')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Function to handle print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center bg-white border border-gray-300 text-green-700 hover:bg-gray-50 hover:border-green-300 px-4 py-2 rounded-lg shadow-sm transition-all"
          >
            <FiArrowLeft className="mr-2" /> Back to search
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Recipe Header */}
          <div className="relative">
            <img
              className="w-full h-64 object-cover"
              src={recipe.image || 'https://source.unsplash.com/random/800x600/?food'}
              alt={recipe.name}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div className="flex items-center space-x-2 text-white/90">
                <span className="flex items-center">
                  <FiClock className="mr-1" /> {recipe.totalTime || recipe.time} mins
                </span>
                <span>•</span>
                <span>{recipe.servings} servings</span>
                <span>•</span>
                <span className="capitalize">{recipe.difficulty || 'Easy'}</span>
              </div>
              <h1 className="mt-2 text-3xl font-bold text-white">{recipe.name}</h1>
              <p className="mt-1 text-white/90">{recipe.description || 'A delicious recipe just for you!'}</p>
              
              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-2">
                {recipe.tags?.map((tag, index) => (
                  <span key={index} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Ingredients */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">
                Ingredients
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recipe.ingredients.map((ingredient, index) => {
                  // Handle both string and object formats
                  const displayText = typeof ingredient === 'string' 
                    ? ingredient 
                    : `${ingredient.amount || ''} ${ingredient.unit || ''} ${ingredient.name || ''}${ingredient.notes ? ` (${ingredient.notes})` : ''}`.trim();
                  
                  return (
                    <li key={index} className="flex items-start group">
                      <span className="flex-shrink-0 w-1.5 h-1.5 mt-2.5 bg-green-500 rounded-full mr-3 transition-all duration-300 group-hover:bg-green-600"></span>
                      <span className="text-gray-700 group-hover:text-green-800 transition-colors">{displayText}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Instructions */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">
                Instructions
              </h2>
              <ol className="space-y-6">
                {recipe.instructions.map((instruction, index) => {
                  // Handle both string and object formats
                  const stepText = typeof instruction === 'string' 
                    ? instruction 
                    : instruction.step || '';
                  
                  return (
                    <li key={instruction.id || index} className="flex group">
                      <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-800 font-bold mr-4 transition-colors group-hover:bg-green-600 group-hover:text-white">
                        {index + 1}
                      </span>
                      <p className="text-gray-700 group-hover:text-green-800 transition-colors">{stepText}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
            
            {/* Nutrition Info */}
            {recipe.nutrition && (
              <div className="mt-10 bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="text-lg font-semibold text-green-800 mb-4">🍎 Nutrition Information</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(recipe.nutrition).map(([key, value]) => (
                    <div key={key} className="text-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-green-600 text-sm font-medium capitalize">{key}</div>
                      <div className="font-bold text-green-700">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Back to top and print buttons */}
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Back to Top
              </button>
              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center px-4 py-2 border border-green-600 text-sm font-medium rounded-md text-green-700 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
              >
                Print Recipe
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content,
          .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 20px;
            background: white;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default RecipePage;
