import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import { ArrowLeft, Plus, X } from 'lucide-react';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";

const availableIngredients = [
  // Proteínas
  { id: 'bacon', name: 'Bacon', price: 8, category: 'proteina' as const },
  { id: 'calabresa', name: 'Calabresa', price: 7, category: 'proteina' as const },
  { id: 'frango', name: 'Frango Desfiado', price: 7, category: 'proteina' as const },
  { id: 'presunto', name: 'Presunto', price: 6, category: 'proteina' as const },
  { id: 'pepperoni', name: 'Pepperoni', price: 9, category: 'proteina' as const },
  
  // Queijos
  { id: 'mussarela', name: 'Mussarela Extra', price: 5, category: 'queijo' as const },
  { id: 'catupiry', name: 'Catupiry', price: 8, category: 'queijo' as const },
  { id: 'gorgonzola', name: 'Gorgonzola', price: 9, category: 'queijo' as const },
  { id: 'parmesao', name: 'Parmesão', price: 7, category: 'queijo' as const },
  
  // Vegetais
  { id: 'cebola', name: 'Cebola', price: 3, category: 'vegetal' as const },
  { id: 'tomate', name: 'Tomate', price: 3, category: 'vegetal' as const },
  { id: 'azeitona', name: 'Azeitona', price: 4, category: 'vegetal' as const },
  { id: 'pimentao', name: 'Pimentão', price: 3, category: 'vegetal' as const },
  { id: 'champignon', name: 'Champignon', price: 6, category: 'vegetal' as const },
  
  // Extras
  { id: 'oregano', name: 'Orégano', price: 2, category: 'extra' as const },
  { id: 'manjericao', name: 'Manjericão', price: 3, category: 'extra' as const }
];

const categories = [
  { id: 'proteina', name: 'Proteínas' },
  { id: 'queijo', name: 'Queijos' },
  { id: 'vegetal', name: 'Vegetais' },
  { id: 'extra', name: 'Extras' }
];

export function Ingredients2Page() {
  const navigate = useNavigate();
  const { selectedPizza, selectedIngredients, addIngredient, removeIngredient, getTotalPrice } = useOrder();

  if (!selectedPizza) {
    navigate('/home');
    return null;
  }

  const handleContinue = () => {
    navigate('/final-value');
  };

  const isIngredientSelected = (ingredientId: string) => {
    return selectedIngredients.some(ing => ing.id === ingredientId);
  };

  const toggleIngredient = (ingredient: typeof availableIngredients[0]) => {
    if (isIngredientSelected(ingredient.id)) {
      removeIngredient(ingredient.id);
    } else {
      addIngredient(ingredient);
    }
  };

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[500px] mx-auto">
          <button
            onClick={() => navigate('/ingredients')}
            className="text-white hover:text-[#008993] transition-colors"
          >
            <ArrowLeft size={28} />
          </button>
          <div className="w-[120px] h-[50px]">
            <img 
              alt="Freddy Fazbear's Pizza Place" 
              className="w-full h-full object-contain pointer-events-none" 
              src={imgImage1} 
            />
          </div>
          <div className="w-7" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 pb-32">
        <div className="max-w-[500px] mx-auto">
          {/* Info */}
          <div className="mb-6">
            <h1 className="font-['Inter',sans-serif] text-white text-[24px] mb-2">
              Ingredientes Adicionais
            </h1>
            <p className="font-['Inter',sans-serif] text-white/70 text-[14px]">
              Adicione ingredientes extras à sua pizza
            </p>
          </div>

          {/* Selected Ingredients Summary */}
          {selectedIngredients.length > 0 && (
            <div className="bg-[#1f1f1f] rounded-lg p-4 mb-6">
              <h3 className="font-['Inter',sans-serif] text-white text-[16px] mb-3">
                Ingredientes Selecionados ({selectedIngredients.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedIngredients.map((ing) => (
                  <div
                    key={ing.id}
                    className="bg-[#008993] text-white rounded-full px-3 py-1 text-[12px] flex items-center gap-2"
                  >
                    <span>{ing.name}</span>
                    <button
                      onClick={() => removeIngredient(ing.id)}
                      className="hover:bg-white/20 rounded-full p-0.5"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients by Category */}
          {categories.map((category) => {
            const categoryIngredients = availableIngredients.filter(
              ing => ing.category === category.id
            );

            return (
              <div key={category.id} className="mb-8">
                <h2 className="font-['Inter',sans-serif] text-white text-[18px] mb-4">
                  {category.name}
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {categoryIngredients.map((ingredient) => {
                    const isSelected = isIngredientSelected(ingredient.id);
                    
                    return (
                      <button
                        key={ingredient.id}
                        onClick={() => toggleIngredient(ingredient)}
                        className={`
                          bg-[#1f1f1f] rounded-lg p-4 transition-all relative
                          ${isSelected 
                            ? 'ring-2 ring-[#008993] bg-[#008993]/10' 
                            : 'hover:bg-[#252525]'
                          }
                        `}
                      >
                        <div className="absolute top-2 right-2">
                          {isSelected ? (
                            <div className="bg-[#008993] rounded-full p-1">
                              <X size={12} className="text-white" />
                            </div>
                          ) : (
                            <div className="bg-white/10 rounded-full p-1">
                              <Plus size={12} className="text-white" />
                            </div>
                          )}
                        </div>
                        <div className="text-left pr-6">
                          <h3 className="font-['Inter',sans-serif] text-white text-[14px] mb-2">
                            {ingredient.name}
                          </h3>
                          <p className="font-['Inter',sans-serif] text-[#008993] text-[13px]">
                            + R$ {ingredient.price.toFixed(2)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1f1f1f] px-4 py-4 shadow-2xl">
        <div className="max-w-[500px] mx-auto flex items-center justify-between gap-4">
          <div className="text-left">
            <p className="font-['Inter',sans-serif] text-white/60 text-[12px]">
              Total
            </p>
            <p className="font-['Inter',sans-serif] text-white text-[20px]">
              R$ {getTotalPrice().toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleContinue}
            className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-8 py-3 rounded-full transition-all flex-1 max-w-[200px]"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
