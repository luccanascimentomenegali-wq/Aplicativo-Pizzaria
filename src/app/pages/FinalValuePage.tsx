import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import { ArrowLeft, MapPin } from 'lucide-react';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { useState } from 'react';

export function FinalValuePage() {
  const navigate = useNavigate();
  const { selectedPizza, size, border, selectedIngredients, getTotalPrice, deliveryAddress, setDeliveryAddress } = useOrder();
  const [address, setAddress] = useState(deliveryAddress);

  if (!selectedPizza) {
    navigate('/home');
    return null;
  }

  const handleContinue = () => {
    if (!address.trim()) {
      alert('Por favor, insira o endereço de entrega');
      return;
    }
    setDeliveryAddress(address);
    navigate('/payment');
  };

  const sizeNames = {
    pequena: 'Pequena (4 fatias)',
    media: 'Média (6 fatias)',
    grande: 'Grande (8 fatias)',
    gigante: 'Gigante (12 fatias)'
  };

  const borderNames = {
    tradicional: 'Tradicional',
    catupiry: 'Catupiry',
    cheddar: 'Cheddar'
  };

  const borderPrices = {
    tradicional: 0,
    catupiry: 8,
    cheddar: 8
  };

  const deliveryFee = 8.00;
  const totalWithDelivery = getTotalPrice() + deliveryFee;

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[500px] mx-auto">
          <button
            onClick={() => navigate('/ingredients2')}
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
          {/* Title */}
          <div className="mb-6">
            <h1 className="font-['Inter',sans-serif] text-white text-[24px] mb-2">
              Resumo do Pedido
            </h1>
            <p className="font-['Inter',sans-serif] text-white/70 text-[14px]">
              Confira os detalhes antes de finalizar
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-[#1f1f1f] rounded-lg p-4 mb-6">
            <h2 className="font-['Inter',sans-serif] text-white text-[18px] mb-4">
              {selectedPizza.name}
            </h2>
            
            {/* Size and Border */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="font-['Inter',sans-serif] text-white/70 text-[14px]">
                  Tamanho:
                </span>
                <span className="font-['Inter',sans-serif] text-white text-[14px]">
                  {sizeNames[size]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-['Inter',sans-serif] text-white/70 text-[14px]">
                  Borda:
                </span>
                <span className="font-['Inter',sans-serif] text-white text-[14px]">
                  {borderNames[border]}
                  {borderPrices[border] > 0 && (
                    <span className="text-[#008993] ml-2">
                      + R$ {borderPrices[border].toFixed(2)}
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Additional Ingredients */}
            {selectedIngredients.length > 0 && (
              <div className="border-t border-white/10 pt-4">
                <h3 className="font-['Inter',sans-serif] text-white text-[16px] mb-3">
                  Ingredientes Adicionais
                </h3>
                <div className="space-y-2">
                  {selectedIngredients.map((ing) => (
                    <div key={ing.id} className="flex justify-between">
                      <span className="font-['Inter',sans-serif] text-white/70 text-[14px]">
                        {ing.name}
                      </span>
                      <span className="font-['Inter',sans-serif] text-[#008993] text-[14px]">
                        + R$ {ing.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Delivery Address */}
          <div className="mb-6">
            <label className="font-['Inter',sans-serif] text-white text-[16px] mb-3 block">
              Endereço de Entrega
            </label>
            <div className="relative">
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rua, número, bairro, cidade"
                className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <MapPin size={20} className="text-[#1D1B20]" />
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-[#1f1f1f] rounded-lg p-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-['Inter',sans-serif] text-white/70 text-[14px]">
                  Subtotal
                </span>
                <span className="font-['Inter',sans-serif] text-white text-[14px]">
                  R$ {getTotalPrice().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-['Inter',sans-serif] text-white/70 text-[14px]">
                  Taxa de entrega
                </span>
                <span className="font-['Inter',sans-serif] text-white text-[14px]">
                  R$ {deliveryFee.toFixed(2)}
                </span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between">
                <span className="font-['Inter',sans-serif] text-white text-[18px]">
                  Total
                </span>
                <span className="font-['Inter',sans-serif] text-[#008993] text-[20px]">
                  R$ {totalWithDelivery.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1f1f1f] px-4 py-4 shadow-2xl">
        <div className="max-w-[500px] mx-auto">
          <button
            onClick={handleContinue}
            className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-8 py-3 rounded-full transition-all w-full"
          >
            Ir para Pagamento
          </button>
        </div>
      </div>
    </div>
  );
}
