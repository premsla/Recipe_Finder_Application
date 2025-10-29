// Recipe generation service using Perplexity API
// Note: In production, use environment variables for API keys

const API_KEY = import.meta.env.VITE_PERPLEXITY_API_KEY;
const API_URL = 'https://api.perplexity.ai/chat/completions';

/**
 * Generates a recipe based on the provided parameters
 * @param {string[]} ingredients - Array of ingredient names
 * @param {string} mood - The desired mood (e.g., 'happy', 'romantic')
 * @param {string} taste - The desired taste profile (e.g., 'spicy', 'sweet')
 * @param {number} time - Maximum cooking time in minutes
 * @returns {Promise<Object>} The generated recipe
 */
export const generateRecipe = async (ingredients, mood, taste, time) => {
  try {
    const prompt = `Generate a detailed recipe with the following criteria:
- Main ingredients: ${ingredients.join(', ')}
- Mood: ${mood}
- Taste preference: ${taste}
- Cooking time: ${time} minutes

Please provide the recipe in this JSON format:
{
  "id": "unique-recipe-id",
  "name": "Recipe Name",
  "description": "Brief description of the dish",
  "prepTime": "X mins",
  "cookTime": "X mins",
  "totalTime": "X mins",
  "servings": X,
  "difficulty": "Easy/Medium/Hard",
  "image": "URL to an appropriate food image",
  "ingredients": [
    {"id": 1, "name": "ingredient name", "amount": "X", "unit": "unit", "notes": ""}
  ],
  "instructions": [
    {"id": 1, "step": "Step 1..."},
    {"id": 2, "step": "Step 2..."}
  ],
  "nutrition": {
    "calories": "XXX",
    "protein": "XXg",
    "carbs": "XXg",
    "fat": "XXg",
    "fiber": "Xg",
    "sugar": "Xg"
  },
  "tags": ["tag1", "tag2"],
  "cuisine": "Type of cuisine"
}`;

    const requestBody = {
      model: 'sonar-pro',
      messages: [
        {
          role: 'system',
          content:
            'You are a professional chef creating detailed, easy-to-follow recipes. Always respond with valid JSON that matches the requested format. Include a relevant food image URL from a free image service like Unsplash.',
        },
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.7,
      stream: false,
    };

    console.log('Sending request to Perplexity API');

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`, // ✅ fixed syntax
        'Accept': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const responseText = await response.text();

    if (!response.ok) {
      console.error('API Error Response:', responseText);
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = JSON.parse(responseText);

    if (data.choices && data.choices[0]?.message?.content) {
      try {
        const content = data.choices[0].message.content;
        const jsonMatch = content.match(/(?:json)?\n([\s\S]*?)\n/) || [null, content];
        const recipeData = JSON.parse(jsonMatch[1] || jsonMatch[0]);

        // Add fallback image if none provided
        if (!recipeData.image) {
          recipeData.image = `https://source.unsplash.com/random/800x600/?${
            recipeData.tags ? recipeData.tags[0] : 'food'
          }`;
        }

        recipeData.id = recipeData.id || `recipe-${Date.now()}`;
        recipeData.tags = recipeData.tags || [];
        recipeData.cuisine = recipeData.cuisine || 'International';

        return recipeData;
      } catch (parseError) {
        console.error('Error parsing API response:', parseError);
        console.error('Raw response content:', data.choices[0].message.content);
        throw new Error('Failed to parse recipe data. The response format was invalid.');
      }
    }

    throw new Error('Invalid response format from API');
  } catch (error) {
    console.error('Error generating recipe:', error);
    if (import.meta.env.DEV) {
      console.warn('Using mock recipe due to error');
      return getMockRecipe(ingredients, mood, taste, time);
    }
    throw error;
  }
};

/**
 * Generates a mock recipe for development purposes
 * @private
 */
function getMockRecipe(ingredients, mood, taste, time) {
  const id = `mock-${Date.now()}`;
  const name = `${mood} ${ingredients[0] || 'Recipe'}`;

  return {
    id,
    name,
    description: `A delicious ${taste} ${mood} dish made with ${ingredients.join(', ')}`,
    prepTime: '10 mins',
    cookTime: `${time || 20} mins`,
    totalTime: `${(time || 20) + 10} mins`,
    servings: 4,
    difficulty: 'Medium',
    image: `https://source.unsplash.com/random/800x600/?${ingredients[0] || 'food'}`,
    ingredients: [
      { id: 1, name: ingredients[0] || 'Main ingredient', amount: '2', unit: 'cups', notes: '' },
      { id: 2, name: 'Olive oil', amount: '2', unit: 'tbsp', notes: '' },
      { id: 3, name: 'Salt', amount: '1', unit: 'tsp', notes: 'to taste' },
      { id: 4, name: 'Pepper', amount: '1/2', unit: 'tsp', notes: 'to taste' },
    ],
    instructions: [
      { id: 1, step: `Prepare the ${ingredients[0] || 'ingredients'} as needed.` },
      { id: 2, step: 'Heat oil in a pan over medium heat.' },
      { id: 3, step: `Add the ${ingredients[0] || 'main ingredient'} and cook until done.` },
      { id: 4, step: 'Season with salt and pepper to taste.' },
      { id: 5, step: 'Serve hot and enjoy your delicious meal!' },
    ],
    nutrition: {
      calories: '350',
      protein: '15g',
      carbs: '40g',
      fat: '15g',
      fiber: '5g',
      sugar: '3g',
    },
    tags: [mood, taste, 'quick-meal'],
    cuisine: 'International',
  };
}

export default { generateRecipe };
