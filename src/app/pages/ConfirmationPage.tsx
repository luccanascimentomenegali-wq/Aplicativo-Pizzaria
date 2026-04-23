import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { CheckCircle, Home, MessageCircle } from 'lucide-react';

export function ConfirmationPage() {
  const navigate = useNavigate();
  const { selectedPizza, size, selectedIngredients, getTotalPrice, deliveryAddress, paymentMethod, clearOrder } = useOrder();

  useEffect(() => {
    if (!selectedPizza || !deliveryAddress || !paymentMethod) {
      navigate('/home');
    }
  }, [selectedPizza, deliveryAddress, paymentMethod, navigate]);

  if (!selectedPizza) {
    return null;
  }

  const handleNewOrder = () => {
    clearOrder();
    navigate('/home');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/5500000000000?text=Olá, gostaria de acompanhar meu pedido!', '_blank');
  };

  const sizeNames = {
    pequena: 'Pequena',
    media: 'Média',
    grande: 'Grande',
    gigante: 'Gigante'
  };

  const paymentNames: Record<string, string> = {
    'dinheiro': 'Dinheiro',
    'cartao-debito': 'Cartão de Débito',
    'cartao-credito': 'Cartão de Crédito',
    'pix': 'PIX'
  };

  const estimatedTime = '30-40';
  const deliveryFee = 8.00;
  const total = getTotalPrice() + deliveryFee;

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="w-[150px] h-[60px] mx-auto">
          <img 
            alt="Freddy Fazbear's Pizza Place" 
            className="w-full h-full object-contain pointer-events-none" 
            src={imgImage1} 
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-8">
        <div className="max-w-[500px] mx-auto">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-[#458130] rounded-full p-6">
              <CheckCircle size={64} className="text-white" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="font-['Inter',sans-serif] text-white text-[28px] mb-3">
              Pedido Confirmado!
            </h1>
            <p className="font-['Inter',sans-serif] text-white/70 text-[16px]">
              Seu pedido foi recebido com sucesso e já está sendo preparado
            </p>
          </div>

          {/* Order Number */}
          <div className="bg-[#1f1f1f] rounded-lg p-4 mb-6 text-center">
            <p className="font-['Inter',sans-serif] text-white/60 text-[14px] mb-2">
              Número do Pedido
            </p>
            <p className="font-['Inter',sans-serif] text-[#008993] text-[32px]">
              #{Math.floor(Math.random() * 9000) + 1000}
            </p>
          </div>

          {/* Estimated Time */}
          <div className="bg-[#458130]/10 border border-[#458130] rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-1">
                  Tempo estimado de entrega
                </p>
                <p className="font-['Inter',sans-serif] text-white text-[20px]">
                  {estimatedTime} minutos
                </p>
              </div>
              <div className="bg-[#458130] rounded-full p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-[#1f1f1f] rounded-lg p-4 mb-6">
            <h2 className="font-['Inter',sans-serif] text-white text-[18px] mb-4">
              Detalhes do Pedido
            </h2>
            
            <div className="space-y-3">
              <div>
                <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-1">
                  Pizza
                </p>
                <p className="font-['Inter',sans-serif] text-white text-[16px]">
                  {selectedPizza.name} - {sizeNames[size]}
                </p>
              </div>

              {selectedIngredients.length > 0 && (
                <div>
                  <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-1">
                    Ingredientes Extras
                  </p>
                  <p className="font-['Inter',sans-serif] text-white text-[14px]">
                    {selectedIngredients.map(ing => ing.name).join(', ')}
                  </p>
                </div>
              )}

              <div>
                <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-1">
                  Endereço de Entrega
                </p>
                <p className="font-['Inter',sans-serif] text-white text-[14px]">
                  {deliveryAddress}
                </p>
              </div>

              <div>
                <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-1">
                  Forma de Pagamento
                </p>
                <p className="font-['Inter',sans-serif] text-white text-[14px]">
                  {paymentNames[paymentMethod]} (Na entrega)
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <p className="font-['Inter',sans-serif] text-white text-[18px]">
                  Total
                </p>
                <p className="font-['Inter',sans-serif] text-[#008993] text-[24px]">
                  R$ {total.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleNewOrder}
              className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-8 py-3 rounded-full transition-all w-full flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Fazer Novo Pedido
            </button>

            <button
              onClick={handleWhatsApp}
              className="bg-[#25D366] hover:bg-[#20BA5A] active:bg-[#1DA851] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-8 py-3 rounded-full transition-all w-full flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Falar com Atendente
            </button>
          </div>

          {/* Thank You Message */}
          <div className="mt-8 text-center">
            <p className="font-['Inter',sans-serif] text-white/60 text-[14px] leading-relaxed">
              Obrigado por escolher Freddy Fazbear's Pizza Place!<br />
              Estamos preparando seu pedido com todo carinho e atenção.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
