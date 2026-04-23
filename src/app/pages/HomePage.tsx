import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { MessageCircle, ShoppingCart } from 'lucide-react';

const pizzas = [
  {
    id: '1',
    name: 'Margherita',
    description: 'Molho de tomate, mussarela, tomate fresco e manjericão',
    basePrice: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1764705309243-c47cbc9792e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: '2',
    name: 'Pepperoni',
    description: 'Molho de tomate, mussarela e pepperoni especial',
    basePrice: 50.00,
    imageUrl: 'https://images.unsplash.com/photo-1708649360970-1739eb95204b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: '3',
    name: 'Calabresa',
    description: 'Molho de tomate, mussarela, calabresa fatiada e cebola',
    basePrice: 48.00,
    imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: '4',
    name: 'Quatro Queijos',
    description: 'Mussarela, provolone, gorgonzola e parmesão',
    basePrice: 52.00,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: '5',
    name: 'Frango com Catupiry',
    description: 'Molho de tomate, frango desfiado e catupiry original',
    basePrice: 49.00,
    imageUrl: 'https://images.unsplash.com/photo-1747654168933-a0a0c9d78d68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  },
  {
    id: '6',
    name: 'Portuguesa',
    description: 'Presunto, mussarela, ovos, cebola, azeitonas e ervilha',
    basePrice: 51.00,
    imageUrl: 'https://images.unsplash.com/photo-1566843972705-1aad0ee32f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
  }
];

export function HomePage() {
  const navigate = useNavigate();
  const { setSelectedPizza } = useOrder();

  const handleSelectPizza = (pizza: typeof pizzas[0]) => {
    setSelectedPizza(pizza);
    navigate('/ingredients');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/5500000000000?text=Olá, gostaria de fazer um pedido!', '_blank');
  };

  return (
    <div className="bg-[#2a2a2a] min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-[#1f1f1f] w-full py-4 px-4 shadow-lg">
        <div className="w-full max-w-[200px] h-[80px] mx-auto">
          <img 
            alt="Freddy Fazbear's Pizza Place" 
            className="w-full h-full object-contain pointer-events-none" 
            src={imgImage1} 
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-6 pb-24">
        <h1 className="font-['Inter',sans-serif] text-white text-[24px] mb-2 text-center">
          Nosso Cardápio
        </h1>
        <p className="font-['Inter',sans-serif] text-white/70 text-[14px] mb-6 text-center">
          Selecione sua pizza favorita e personalize do seu jeito
        </p>

        {/* Pizza Grid */}
        <div className="grid grid-cols-1 gap-4 max-w-[500px] mx-auto">
          {pizzas.map((pizza) => (
            <div
              key={pizza.id}
              onClick={() => handleSelectPizza(pizza)}
              className="bg-[#1f1f1f] rounded-xl overflow-hidden cursor-pointer hover:bg-[#252525] active:bg-[#2a2a2a] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              <div className="relative h-[200px] w-full overflow-hidden">
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-['Inter',sans-serif] text-white text-[20px] mb-1">
                    {pizza.name}
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <p className="font-['Inter',sans-serif] text-white/80 text-[14px] mb-3 leading-relaxed">
                  {pizza.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-['Inter',sans-serif] text-white text-[18px]">
                    A partir de <span className="text-[#008993]">R$ {pizza.basePrice.toFixed(2)}</span>
                  </span>
                  <ShoppingCart size={20} className="text-[#008993]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20BA5A] active:bg-[#1DA851] text-white rounded-full p-4 shadow-2xl transition-all transform hover:scale-110 active:scale-95 z-50"
      >
        <MessageCircle size={28} fill="white" />
      </button>
    </div>
  );
}