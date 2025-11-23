import React, { useState, useEffect } from 'react';
import { PantryView } from './components/PantryView';
import { RecipeListView } from './components/RecipeListView';
import { MealPlannerView } from './components/MealPlannerView';
import { WeeklyPlan } from './types';
import { ShoppingBasket, UtensilsCrossed, Calendar } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [currentView, setCurrentView] = useState<'pantry' | 'recipes' | 'planner'>('pantry');
  const [myPantry, setMyPantry] = useState<string[]>([]);
  const [savedPlan, setSavedPlan] = useState<WeeklyPlan>({});

  // --- Persistence ---
  useEffect(() => {
    const loadedPantry = localStorage.getItem('desiKitchen_pantry');
    const loadedPlan = localStorage.getItem('desiKitchen_plan');
    if (loadedPantry) setMyPantry(JSON.parse(loadedPantry));
    if (loadedPlan) setSavedPlan(JSON.parse(loadedPlan));
  }, []);

  useEffect(() => {
    localStorage.setItem('desiKitchen_pantry', JSON.stringify(myPantry));
  }, [myPantry]);

  useEffect(() => {
    localStorage.setItem('desiKitchen_plan', JSON.stringify(savedPlan));
  }, [savedPlan]);

  // --- Handlers ---
  const addToPantry = (item: string) => {
    if (!myPantry.includes(item)) {
      setMyPantry([...myPantry, item]);
    }
  };

  const removeFromPantry = (item: string) => {
    setMyPantry(myPantry.filter(i => i !== item));
  };

  const updatePlan = (plan: WeeklyPlan) => {
    setSavedPlan(plan);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-leafy rounded-lg flex items-center justify-center text-white font-bold text-lg">DK</div>
             <h1 className="text-xl font-bold tracking-tight text-stone-900">Desi Kitchen</h1>
          </div>
          <div className="text-xs font-medium text-stone-400 hidden sm:block">
            Your Digital Pantry
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {currentView === 'pantry' && (
          <div className="animate-fade-in">
             <div className="mb-6">
               <h2 className="text-3xl font-bold text-stone-900 mb-2">My Pantry</h2>
               <p className="text-stone-500">Select ingredients you currently have at home.</p>
             </div>
             <PantryView 
               myPantry={myPantry} 
               addToPantry={addToPantry} 
               removeFromPantry={removeFromPantry} 
             />
          </div>
        )}

        {currentView === 'recipes' && (
          <div className="animate-fade-in">
             <div className="mb-6">
               <h2 className="text-3xl font-bold text-stone-900 mb-2">Recipe Engine</h2>
               <p className="text-stone-500">Based on {myPantry.length} items in your pantry.</p>
             </div>
             <RecipeListView myPantry={myPantry} />
          </div>
        )}

        {currentView === 'planner' && (
          <div className="animate-fade-in">
             <div className="mb-6">
               <h2 className="text-3xl font-bold text-stone-900 mb-2">Meal Planner</h2>
               <p className="text-stone-500">Plan your week from Saturday to Friday.</p>
             </div>
             <MealPlannerView 
               plan={savedPlan} 
               updatePlan={updatePlan} 
               myPantry={myPantry}
             />
          </div>
        )}
      </main>

      {/* Bottom Navigation (Mobile Friendly) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 pb-safe z-40">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-around">
          <button 
            onClick={() => setCurrentView('pantry')}
            className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'pantry' ? 'text-leafy font-semibold' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <ShoppingBasket size={24} />
            <span className="text-[10px] uppercase tracking-wider">Pantry</span>
          </button>
          
          <button 
             onClick={() => setCurrentView('recipes')}
             className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'recipes' ? 'text-leafy font-semibold' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <div className="relative">
              <UtensilsCrossed size={24} />
              {/* Badge for "Cook Now" counts could go here */}
            </div>
            <span className="text-[10px] uppercase tracking-wider">Recipes</span>
          </button>

          <button 
             onClick={() => setCurrentView('planner')}
             className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'planner' ? 'text-leafy font-semibold' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <Calendar size={24} />
            <span className="text-[10px] uppercase tracking-wider">Planner</span>
          </button>
        </div>
      </nav>
      
      {/* iOS Safe Area Spacer for padding bottom content above nav */}
      <div className="h-20" /> 
    </div>
  );
};

export default App;
