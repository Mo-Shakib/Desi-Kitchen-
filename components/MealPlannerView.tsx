import React, { useState } from 'react';
import { DAYS_OF_WEEK, BANGLADESHI_RECIPES } from '../constants';
import { WeeklyPlan, DayOfWeek, MealType } from '../types';
import { CalendarDays, Trash2, PlusCircle, Save } from 'lucide-react';

interface MealPlannerViewProps {
  plan: WeeklyPlan;
  updatePlan: (plan: WeeklyPlan) => void;
  myPantry: string[];
}

export const MealPlannerView: React.FC<MealPlannerViewProps> = ({ plan, updatePlan, myPantry }) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Saturday');
  const [isEditing, setIsEditing] = useState<{ day: DayOfWeek; meal: MealType } | null>(null);

  const getRecipeName = (id?: number) => {
    if (!id) return null;
    return BANGLADESHI_RECIPES.find(r => r.id === id)?.name || 'Unknown Recipe';
  };

  const handleAssign = (recipeId: number) => {
    if (isEditing) {
      const newPlan = { ...plan };
      if (!newPlan[isEditing.day]) newPlan[isEditing.day] = {};
      newPlan[isEditing.day][isEditing.meal] = recipeId;
      updatePlan(newPlan);
      setIsEditing(null);
    }
  };

  const handleRemove = (day: DayOfWeek, meal: MealType) => {
    const newPlan = { ...plan };
    if (newPlan[day]) {
      delete newPlan[day][meal];
      updatePlan(newPlan);
    }
  };

  const availableRecipes = BANGLADESHI_RECIPES.filter(r => {
    // Show all recipes, but maybe highlight the ones they can cook?
    // For simplicity, showing all allows aspirational planning.
    return true; 
  });

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 pb-20">
      
      {/* Day Selector (Mobile/Tablet) */}
      <div className="md:w-1/4 flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 scrollbar-hide">
        {DAYS_OF_WEEK.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`
              flex-shrink-0 px-4 py-3 rounded-xl text-left font-medium transition-all
              ${selectedDay === day 
                ? 'bg-stone-800 text-white shadow-lg' 
                : 'bg-white text-stone-600 hover:bg-stone-100'}
            `}
          >
            <span className="block text-sm opacity-70 uppercase tracking-wider">{day.substring(0, 3)}</span>
            <span className="block text-lg">{day}</span>
          </button>
        ))}
      </div>

      {/* Main Day View */}
      <div className="md:w-3/4 bg-white rounded-2xl shadow-sm border border-stone-100 p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
          <CalendarDays className="mr-3 text-leafy" />
          Plan for {selectedDay}
        </h2>

        <div className="space-y-6">
          {(['Breakfast', 'Lunch', 'Dinner'] as MealType[]).map((mealType) => {
            const recipeId = plan[selectedDay]?.[mealType];
            const recipeName = getRecipeName(recipeId);
            
            return (
              <div key={mealType} className="border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-stone-500 font-semibold uppercase tracking-wider text-sm">{mealType}</h3>
                  {recipeId && (
                    <button 
                      onClick={() => handleRemove(selectedDay, mealType)}
                      className="text-terracotta hover:bg-red-50 p-1 rounded transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                {recipeId ? (
                   <div className="bg-turmeric-light/10 border border-turmeric-light/30 rounded-lg p-4 flex items-center justify-between">
                     <span className="font-bold text-stone-800">{recipeName}</span>
                     <button 
                       onClick={() => setIsEditing({ day: selectedDay, meal: mealType })}
                       className="text-sm text-leafy-dark font-medium hover:underline"
                     >
                       Change
                     </button>
                   </div>
                ) : (
                  <button
                    onClick={() => setIsEditing({ day: selectedDay, meal: mealType })}
                    className="w-full border-2 border-dashed border-stone-200 rounded-lg p-4 text-stone-400 hover:border-leafy hover:text-leafy transition-colors flex items-center justify-center gap-2 group"
                  >
                    <PlusCircle size={20} className="group-hover:scale-110 transition-transform"/>
                    Add Meal
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recipe Selection Modal/Overlay */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col shadow-2xl">
            <div className="p-5 border-b border-stone-100">
              <h3 className="text-xl font-bold">Select for {isEditing.meal}</h3>
              <p className="text-sm text-stone-500">What are you cooking on {isEditing.day}?</p>
            </div>
            
            <div className="overflow-y-auto p-2 flex-1 space-y-2">
              {availableRecipes
                .filter(r => isEditing.meal === 'Breakfast' ? r.category === 'Breakfast' : r.category !== 'Breakfast') // Simple filter logic for breakfast vs others
                .map(recipe => (
                <button
                  key={recipe.id}
                  onClick={() => handleAssign(recipe.id)}
                  className="w-full text-left p-3 hover:bg-stone-50 rounded-lg flex items-center justify-between group transition-colors"
                >
                  <div>
                    <div className="font-semibold text-stone-800">{recipe.name}</div>
                    <div className="text-xs text-stone-500">{recipe.category}</div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 text-leafy">
                    <Save size={18} />
                  </div>
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-stone-100">
              <button 
                onClick={() => setIsEditing(null)}
                className="w-full py-3 bg-stone-100 text-stone-600 font-bold rounded-xl hover:bg-stone-200 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
