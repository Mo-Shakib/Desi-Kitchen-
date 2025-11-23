import React, { useMemo } from 'react';
import { INGREDIENT_DATABASE, STAPLES } from '../constants';
import { Ingredient } from '../types';
import { Check, Plus, AlertCircle } from 'lucide-react';

interface PantryViewProps {
  myPantry: string[];
  addToPantry: (item: string) => void;
  removeFromPantry: (item: string) => void;
}

export const PantryView: React.FC<PantryViewProps> = ({ myPantry, addToPantry, removeFromPantry }) => {
  
  const groupedIngredients = useMemo(() => {
    const groups: Record<string, Ingredient[]> = {
      'Proteins': [],
      'Vegetables': [],
      'Spices': [],
      'Grains': [],
    };
    
    INGREDIENT_DATABASE.forEach(ing => {
      if (groups[ing.category]) {
        groups[ing.category].push(ing);
      }
    });
    return groups;
  }, []);

  const hasRice = myPantry.some(item => item.includes('Rice'));

  return (
    <div className="space-y-8 pb-20">
      
      {/* Rice Warning */}
      {!hasRice && (
        <div className="bg-orange-100 border-l-4 border-orange-500 p-4 rounded-r shadow-sm flex items-start">
           <AlertCircle className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0" />
           <div>
             <h3 className="font-bold text-orange-800">The "Bhat" Factor</h3>
             <p className="text-orange-700 text-sm">Your pantry has no Rice! In a Desi Kitchen, rice is life. Don't forget to add it.</p>
           </div>
        </div>
      )}

      {/* Staples Note */}
      <div className="bg-stone-100 p-4 rounded-lg text-sm text-stone-600 border border-stone-200">
        <span className="font-semibold">Note:</span> We assume you always have the basics: {STAPLES.join(', ')}. No need to add them!
      </div>

      {Object.entries(groupedIngredients).map(([category, ingredients]) => (
        <div key={category} className="bg-white p-5 rounded-xl shadow-sm border border-stone-100">
          <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
            {category === 'Spices' && <span className="mr-2 text-2xl">🌶️</span>}
            {category === 'Proteins' && <span className="mr-2 text-2xl">🐟</span>}
            {category === 'Vegetables' && <span className="mr-2 text-2xl">🍆</span>}
            {category === 'Grains' && <span className="mr-2 text-2xl">🌾</span>}
            {category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {(ingredients as Ingredient[]).map((item) => {
              const isSelected = myPantry.includes(item.name);
              return (
                <button
                  key={item.id}
                  onClick={() => isSelected ? removeFromPantry(item.name) : addToPantry(item.name)}
                  className={`
                    px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 border flex items-center gap-2
                    ${isSelected 
                      ? 'bg-leafy text-white border-leafy shadow-md transform scale-105' 
                      : 'bg-white text-stone-600 border-stone-200 hover:border-leafy-light hover:bg-leafy-light/10'}
                  `}
                >
                  {item.name}
                  {isSelected ? <Check size={14} /> : <Plus size={14} />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};