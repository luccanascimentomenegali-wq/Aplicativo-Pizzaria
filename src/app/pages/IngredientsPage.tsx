import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import { ArrowLeft, Check } from 'lucide-react';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";

const sizes = [
  { id: 'pequena', name: 'Pequena', description: '4 fatias', multiplier: 0.8 },
  { id: 'media', name: 'Média', description: '6 fatias', multiplier: 1 },
  { id: 'grande', name: 'Grande', description: '8 fatias', multiplier: 1.3 },
  { id: 'gigante', name: 'Gigante', description: '12 fatias', multiplier: 1.6 }
];

const borders = [
  { id: 'tradicional', name: 'Tradicional', price: 0 },
  { id: 'catupiry', name: 'Catupiry', price: 8 },
  { id: 'cheddar', name: 'Cheddar', price: 8 }
];

export function IngredientsPage() {
  const navigate = useNavigate();
  const { selectedPizza, size, setSize, border, setBorder } = useOrder();

  if (!selectedPizza) {
    navigate('/home');
    return null;
  }

  const handleContinue = () => {
    navigate('/ingredients2');
  };

  const calculatePrice = () => {
    let price = selectedPizza.basePrice;
    const sizeMultiplier = sizes.find(s => s.id === size)?.multiplier || 1;
    price *= sizeMultiplier;
    const borderPrice = borders.find(b => b.id === border)?.price || 0;
    price += borderPrice;
    return price;
  };

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[500px] mx-auto">
          <button
            onClick={() => navigate('/home')}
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
          {/* Pizza Info */}
          <div className="mb-6">
            <h1 className="font-['Inter',sans-serif] text-white text-[24px] mb-2">
              {selectedPizza.name}
            </h1>
            <p className="font-['Inter',sans-serif] text-white/70 text-[14px]">
              Personalize sua pizza
            </p>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <h2 className="font-['Inter',sans-serif] text-white text-[18px] mb-4">
              Escolha o Tamanho
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {sizes.map((sizeOption) => (
                <button
                  key={sizeOption.id}
                  onClick={() => setSize(sizeOption.id as any)}
                  className={`
                    bg-[#1f1f1f] rounded-lg p-4 transition-all relative
                    ${size === sizeOption.id 
                      ? 'ring-2 ring-[#008993] bg-[#008993]/10' 
                      : 'hover:bg-[#252525]'
                    }
                  `}
                >
                  {size === sizeOption.id && (
                    <div className="absolute top-2 right-2 bg-[#008993] rounded-full p-1">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                  <div className="text-left">
                    <h3 className="font-['Inter',sans-serif] text-white text-[16px] mb-1">
                      {sizeOption.name}
                    </h3>
                    <p className="font-['Inter',sans-serif] text-white/60 text-[12px]">
                      {sizeOption.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Border Selection */}
          <div className="mb-8">
            <h2 className="font-['Inter',sans-serif] text-white text-[18px] mb-4">
              Escolha a Borda
            </h2>
            <div className="space-y-3">
              {borders.map((borderOption) => (
                <button
                  key={borderOption.id}
                  onClick={() => setBorder(borderOption.id as any)}
                  className={`
                    bg-[#1f1f1f] rounded-lg p-4 w-full transition-all relative
                    ${border === borderOption.id 
                      ? 'ring-2 ring-[#008993] bg-[#008993]/10' 
                      : 'hover:bg-[#252525]'
                    }
                  `}
                >
                  {border === borderOption.id && (
                    <div className="absolute top-4 right-4 bg-[#008993] rounded-full p-1">
                      <Check size={16} className="text-white" />
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="text-left">
                      <h3 className="font-['Inter',sans-serif] text-white text-[16px]">
                        {borderOption.name}
                      </h3>
                    </div>
                    <span className="font-['Inter',sans-serif] text-white/80 text-[14px]">
                      {borderOption.price > 0 ? `+ R$ ${borderOption.price.toFixed(2)}` : 'Grátis'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1f1f1f] px-4 py-4 shadow-2xl">
        <div className="max-w-[500px] mx-auto flex items-center justify-between gap-4">
          <div className="text-left">
            <p className="font-['Inter',sans-serif] text-white/60 text-[12px]">
              Subtotal
            </p>
            <p className="font-['Inter',sans-serif] text-white text-[20px]">
              R$ {calculatePrice().toFixed(2)}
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
