import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import { ArrowLeft, Banknote, CreditCard, Check } from 'lucide-react';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";

const paymentMethods = [
  {
    id: 'dinheiro',
    name: 'Dinheiro',
    description: 'Pagamento na entrega',
    icon: Banknote,
    requiresChange: true
  },
  {
    id: 'cartao-debito',
    name: 'Cartão de Débito',
    description: 'Máquina na entrega',
    icon: CreditCard,
    requiresChange: false
  },
  {
    id: 'cartao-credito',
    name: 'Cartão de Crédito',
    description: 'Máquina na entrega',
    icon: CreditCard,
    requiresChange: false
  },
  {
    id: 'pix',
    name: 'PIX',
    description: 'Pagamento na entrega',
    icon: Banknote,
    requiresChange: false
  }
];

export function PaymentPage() {
  const navigate = useNavigate();
  const { selectedPizza, getTotalPrice, setPaymentMethod } = useOrder();
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [changeFor, setChangeFor] = useState<string>('');

  if (!selectedPizza) {
    navigate('/home');
    return null;
  }

  const handleFinish = () => {
    if (!selectedMethod) {
      alert('Por favor, selecione uma forma de pagamento');
      return;
    }

    const method = paymentMethods.find(m => m.id === selectedMethod);
    
    if (method?.requiresChange && changeFor) {
      const changeValue = parseFloat(changeFor);
      const total = getTotalPrice() + 8; // incluindo taxa de entrega
      
      if (changeValue < total) {
        alert('O valor para troco deve ser maior que o total do pedido');
        return;
      }
    }

    setPaymentMethod(selectedMethod);
    navigate('/confirmation');
  };

  const deliveryFee = 8.00;
  const total = getTotalPrice() + deliveryFee;

  const selectedPaymentMethod = paymentMethods.find(m => m.id === selectedMethod);

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[500px] mx-auto">
          <button
            onClick={() => navigate('/final-value')}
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
              Forma de Pagamento
            </h1>
            <p className="font-['Inter',sans-serif] text-white/70 text-[14px]">
              Todos os pagamentos são realizados na entrega
            </p>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3 mb-6">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              const isSelected = selectedMethod === method.id;

              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`
                    bg-[#1f1f1f] rounded-lg p-4 w-full transition-all relative
                    ${isSelected 
                      ? 'ring-2 ring-[#008993] bg-[#008993]/10' 
                      : 'hover:bg-[#252525]'
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      p-3 rounded-lg
                      ${isSelected ? 'bg-[#008993]' : 'bg-white/5'}
                    `}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-['Inter',sans-serif] text-white text-[16px] mb-1">
                        {method.name}
                      </h3>
                      <p className="font-['Inter',sans-serif] text-white/60 text-[12px]">
                        {method.description}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="bg-[#008993] rounded-full p-1">
                        <Check size={16} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Change for Money */}
          {selectedPaymentMethod?.requiresChange && (
            <div className="bg-[#1f1f1f] rounded-lg p-4 mb-6">
              <label className="font-['Inter',sans-serif] text-white text-[16px] mb-3 block">
                Troco para quanto? (Opcional)
              </label>
              <input
                type="number"
                value={changeFor}
                onChange={(e) => setChangeFor(e.target.value)}
                placeholder="R$ 0,00"
                className="bg-[#2a2a2a] w-full rounded-lg px-4 py-3 text-[16px] text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#008993]"
              />
              {changeFor && (
                <p className="font-['Inter',sans-serif] text-[#008993] text-[14px] mt-2">
                  Troco: R$ {(parseFloat(changeFor) - total).toFixed(2)}
                </p>
              )}
            </div>
          )}

          {/* Total */}
          <div className="bg-[#1f1f1f] rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="font-['Inter',sans-serif] text-white text-[18px]">
                Total a pagar
              </span>
              <span className="font-['Inter',sans-serif] text-[#008993] text-[24px]">
                R$ {total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Important Info */}
          <div className="mt-6 bg-[#458130]/10 border border-[#458130] rounded-lg p-4">
            <p className="font-['Inter',sans-serif] text-white text-[14px] leading-relaxed">
              <span className="text-[#458130]">Importante:</span> O pagamento será realizado no momento da entrega. Nosso entregador levará a máquina de cartão caso necessário.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1f1f1f] px-4 py-4 shadow-2xl">
        <div className="max-w-[500px] mx-auto">
          <button
            onClick={handleFinish}
            className="bg-[#458130] hover:bg-[#3d7129] active:bg-[#356222] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-8 py-3 rounded-full transition-all w-full"
          >
            Finalizar Pedido
          </button>
        </div>
      </div>
    </div>
  );
}
