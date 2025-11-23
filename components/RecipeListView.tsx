import React, { useMemo, useState } from 'react';
import { BANGLADESHI_RECIPES, STAPLES } from '../constants';
import { RecipeMatch, Recipe } from '../types';
import { ChefHat, ShoppingCart, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface RecipeListViewProps {
  myPantry: string[];
}

export const RecipeListView: React.FC<RecipeListViewProps> = ({ myPantry }) => {
  const [filter, setFilter] = useState<'All' | 'Cook Now' | 'Almost There'>('All');

  // Logic: The "Brain" of the operation
  const matchedRecipes: RecipeMatch[] = useMemo(() => {
    return BANGLADESHI_RECIPES.map((recipe) => {
      // Filter out staples from requirements so user doesn't need to add 'Salt' to pantry
      const requiredIngredients = recipe.ingredients.filter(ing => 
        !STAPLES.some(staple => ing.toLowerCase().includes(staple.toLowerCase())) &&
        // Also handle "Coconut Milk" not being a staple, but "Oil" is. 
        // Need to be careful. The STAPLES array is definitive.
        !STAPLES.includes(ing)
      );

      const missing = requiredIngredients.filter(ing => !myPantry.includes(ing));
      
      const totalRequired = requiredIngredients.length;
      // Prevent division by zero if a recipe only has staples (unlikely but safe)
      const matchPercentage = totalRequired === 0 ? 100 : ((totalRequired - missing.length) / totalRequired) * 100;

      let status: 'Cook Now' | 'Almost There' | 'Shopping Needed' = 'Shopping Needed';
      if (missing.length === 0) status = 'Cook Now';
      else if (missing.length <= 2) status = 'Almost There';

      return {
        ...recipe,
        missingIngredients: missing,
        matchPercentage,
        status
      };
    }).sort((a, b) => {
      // Sort by status priority then percentage
      const statusWeight = { 'Cook Now': 3, 'Almost There': 2, 'Shopping Needed': 1 };
      if (statusWeight[a.status] !== statusWeight[b.status]) {
        return statusWeight[b.status] - statusWeight[a.status];
      }
      return b.matchPercentage - a.matchPercentage;
    });
  }, [myPantry]);

  const displayedRecipes = matchedRecipes.filter(r => {
    if (filter === 'All') return true;
    return r.status === filter;
  });

  const cookNowCount = matchedRecipes.filter(r => r.status === 'Cook Now').length;

  if (myPantry.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-6">
        <div className="bg-turmeric-light/20 p-6 rounded-full mb-6">
          <ChefHat size={48} className="text-turmeric-dark" />
        </div>
        <h2 className="text-2xl font-bold text-stone-800 mb-2">Your Pantry is Empty!</h2>
        <p className="text-stone-500 max-w-xs">
          We can't suggest authentic recipes without ingredients. Go to the <b>Pantry</b> tab and add what you have at home (Start with Rice & Dal!).
        </p>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Summary Header */}
      <div className="mb-6 bg-gradient-to-r from-leafy-dark to-leafy p-6 rounded-2xl text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Recipe Suggestions</h2>
        <p className="opacity-90">
          You can cook <span className="font-bold text-turmeric-light text-lg">{cookNowCount}</span> recipes right now!
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Cook Now', 'Almost There'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-colors
              ${filter === f 
                ? 'bg-stone-800 text-white shadow-md' 
                : 'bg-white text-stone-600 border border-stone-200'
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedRecipes.map((recipe) => (
          <div 
            key={recipe.id}
            className={`
              relative bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col
              ${recipe.isSpecial && recipe.status === 'Cook Now' ? 'ring-2 ring-turmeric shadow-turmeric/20' : 'border border-stone-100'}
            `}
          >
            {/* Special Badge */}
            {recipe.isSpecial && (
              <div className="absolute top-0 right-0 bg-turmeric text-stone-900 text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10 uppercase tracking-wider">
                Special Dish
              </div>
            )}

            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-stone-800 leading-tight">{recipe.name}</h3>
                  <p className="text-xs text-stone-500 italic mb-1">{recipe.englishName}</p>
                </div>
                {/* Status Badge */}
                <span className={`
                  text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide
                  ${recipe.status === 'Cook Now' ? 'bg-leafy-light/20 text-leafy-dark' : 
                    recipe.status === 'Almost There' ? 'bg-orange-100 text-orange-700' : 'bg-stone-100 text-stone-500'}
                `}>
                  {recipe.status === 'Cook Now' ? 'Ready' : recipe.status}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {recipe.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Ingredients Status */}
              <div className="mb-4">
                {recipe.status === 'Cook Now' ? (
                  <div className="flex items-center text-leafy-dark text-sm bg-leafy/5 p-2 rounded-lg">
                    <CheckCircle2 size={16} className="mr-2" />
                    You have all ingredients!
                  </div>
                ) : (
                  <div className="text-sm">
                    <div className="flex items-center text-terracotta mb-1">
                      <AlertTriangle size={14} className="mr-1.5" />
                      <span className="font-semibold">Missing {recipe.missingIngredients.length} items:</span>
                    </div>
                    <p className="text-stone-500 pl-5 text-xs">
                      {recipe.missingIngredients.join(', ')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Accordion / Details could go here, for now just simple view */}
            <div className="bg-stone-50 p-3 px-5 border-t border-stone-100 mt-auto">
               <div className="text-xs text-stone-400 font-medium uppercase tracking-wider mb-1">Instructions</div>
               <p className="text-stone-600 text-sm line-clamp-3 hover:line-clamp-none transition-all cursor-default">
                 {recipe.instructions}
               </p>
            </div>
          </div>
        ))}

        {displayedRecipes.length === 0 && (
          <div className="col-span-full text-center py-10 text-stone-400">
            No recipes match this filter. Try adding more variety to your pantry!
          </div>
        )}
      </div>
    </div>
  );
};
