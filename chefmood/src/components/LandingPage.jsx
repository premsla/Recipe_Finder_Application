import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const [ingredients, setIngredients] = useState('');
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedTaste, setSelectedTaste] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'romantic', emoji: '😍', label: 'Romantic' },
    { id: 'adventurous', emoji: '🤠', label: 'Adventurous' },
    { id: 'cozy', emoji: '☕', label: 'Cozy' },
  ];

  const tastes = [
    { id: 'spicy', emoji: '🌶️', label: 'Spicy' },
    { id: 'sweet', emoji: '🍬', label: 'Sweet' },
    { id: 'savory', emoji: '🧀', label: 'Savory' },
    { id: 'sour', emoji: '🍋', label: 'Sour' },
  ];

  const times = [
    { id: '15', emoji: '⚡', label: '< 15 min' },
    { id: '30', emoji: '⏱️', label: '30 min' },
    { id: '45', emoji: '🍳', label: '45 min' },
    { id: '60', emoji: '🍲', label: '1h+' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ingredients || !selectedMood || !selectedTaste || !selectedTime) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      navigate(`/recipe?ingredients=${encodeURIComponent(ingredients)}&mood=${selectedMood}&taste=${selectedTaste}&time=${selectedTime}`);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 p-4 md:p-8 relative overflow-hidden flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 to-emerald-400"></div>

        {/* Main Content Card */}
        <div className="w-full relative z-10 bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
          {/* Header Section */}
          <header className="text-center mb-12">
            <div className="flex flex-col items-center justify-center">
              <div className="mb-6 px-4 py-2 bg-green-100 rounded-full border border-green-200">
                <span className="text-green-700 text-sm font-medium">✨ AI-Powered Recipe Generator</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-green-600 mb-6">
                ChefMood
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl">
                Tell us what you're craving, and we'll create a magical recipe just for you!
              </p>
            </div>
          </header>

        {/* Main Card */}
        <div className="relative">
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-400/20 rounded-full filter blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald-400/20 rounded-full filter blur-3xl -z-10"></div>
          
          <div className="w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-green-600">
                What's cooking today? <span className="ml-2">🍳</span>
              </h1>
              <p className="text-lg text-gray-600">Let's create something delicious!</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Ingredients Input */}
              <div className="relative group mb-6">
                <label htmlFor="ingredients" className="block text-sm font-medium text-indigo-100 mb-2">
                  What ingredients do you have? <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="ingredients"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="e.g., chicken, rice, tomatoes..."
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border-2 border-gray-200 focus:border-green-300 focus:ring-0 text-gray-800 placeholder-gray-400 outline-none transition-all duration-300 text-lg font-medium text-center"
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
              </div>

              {/* Mood Selection */}
              <div>
                <p className="text-sm font-medium text-gray-600 mb-3">How are you feeling today? <span className="text-red-500">*</span></p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {moods.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setSelectedMood(mood.id)}
                      className={`flex flex-col items-center justify-center py-4 px-2 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        selectedMood === mood.id
                          ? 'bg-green-100 border-2 border-green-300 shadow-md transform -translate-y-1 text-green-800'
                          : 'bg-white border border-gray-200 hover:border-green-200 hover:bg-green-50'
                      }`}
                    >
                      <span className="text-3xl mb-2">{mood.emoji}</span>
                      <span className="text-sm font-medium text-gray-700">{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Taste Preference */}
              <div>
                <p className="text-sm font-medium text-gray-600 mb-3">What's your taste preference? <span className="text-red-500">*</span></p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {tastes.map((taste) => (
                    <button
                      key={taste.id}
                      type="button"
                      onClick={() => setSelectedTaste(taste.id)}
                      className={`flex flex-col items-center justify-center py-4 px-2 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        selectedTaste === taste.id
                          ? 'bg-green-50 border-2 border-green-200 shadow-md transform -translate-y-1 text-green-700'
                          : 'bg-white border border-gray-200 hover:border-green-200 hover:bg-green-50'
                      }`}
                    >
                      <span className="text-3xl mb-2">{taste.emoji}</span>
                      <span className="text-sm font-medium text-gray-700">{taste.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cooking Time */}
              <div>
                <p className="text-sm font-medium text-gray-600 mb-3">How much time do you have? <span className="text-red-500">*</span></p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {times.map((time) => (
                    <button
                      key={time.id}
                      type="button"
                      onClick={() => setSelectedTime(time.id)}
                      className={`flex flex-col items-center justify-center py-4 px-2 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        selectedTime === time.id
                          ? 'bg-green-100 border-2 border-green-200 shadow-md transform -translate-y-1 text-green-700'
                          : 'bg-white border border-gray-200 hover:border-green-200 hover:bg-green-50'
                      }`}
                    >
                      <span className="text-3xl mb-2">{time.emoji}</span>
                      <span className="text-sm font-medium text-gray-700">{time.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <button
                  type="submit"
                  disabled={isLoading || !ingredients || !selectedMood || !selectedTaste || !selectedTime}
                  className={`w-full py-4 px-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 shadow-md hover:shadow-lg ${
                    isLoading || !ingredients || !selectedMood || !selectedTaste || !selectedTime
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:shadow-green-200'
                  }`}
                >
                  <span className="absolute inset-0 w-full h-full bg-white/10 group-hover:bg-white/20 transition-all duration-300 transform -translate-x-full group-hover:translate-x-0"></span>
                  {isLoading ? (
                    <span className="flex items-center justify-center space-x-3 relative z-10">
                      <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-lg font-semibold">Cooking up something special...</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center space-x-3 text-lg relative z-10">
                      <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">👨‍🍳</span>
                      <span className="text-xl font-semibold">Create My Perfect Recipe!</span>
                      <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">✨</span>
                    </span>
                  )}
                </button>
                
                <p className="mt-6 text-center text-sm text-gray-500">
                  <span className="inline-block px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                    🍃 Fresh & Healthy Recipes • 🧑‍🍳 AI-Powered • 🥗 Customized to Your Taste
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
     
      
    </div>
  );
};

export default LandingPage;
