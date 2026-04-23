import { createContext, useContext, useState, ReactNode } from 'react';

interface Pizza {
  id: string;
  name: string;
  basePrice: number;
  imageUrl: string;
}

interface Ingredient {
  id: string;
  name: string;
  price: number;
  category: 'proteina' | 'queijo' | 'vegetal' | 'extra';
}

interface OrderContextType {
  selectedPizza: Pizza | null;
  setSelectedPizza: (pizza: Pizza | null) => void;
  selectedIngredients: Ingredient[];
  addIngredient: (ingredient: Ingredient) => void;
  removeIngredient: (ingredientId: string) => void;
  size: 'pequena' | 'media' | 'grande' | 'gigante';
  setSize: (size: 'pequena' | 'media' | 'grande' | 'gigante') => void;
  border: 'tradicional' | 'catupiry' | 'cheddar';
  setBorder: (border: 'tradicional' | 'catupiry' | 'cheddar') => void;
  deliveryAddress: string;
  setDeliveryAddress: (address: string) => void;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  getTotalPrice: () => number;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
  const [size, setSize] = useState<'pequena' | 'media' | 'grande' | 'gigante'>('media');
  const [border, setBorder] = useState<'tradicional' | 'catupiry' | 'cheddar'>('tradicional');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const addIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients(prev => [...prev, ingredient]);
  };

  const removeIngredient = (ingredientId: string) => {
    setSelectedIngredients(prev => prev.filter(ing => ing.id !== ingredientId));
  };

  const getTotalPrice = () => {
    let total = selectedPizza?.basePrice || 0;
    
    // Adiciona preço dos ingredientes
    selectedIngredients.forEach(ing => {
      total += ing.price;
    });
    
    // Multiplicador por tamanho
    const sizeMultiplier = {
      pequena: 0.8,
      media: 1,
      grande: 1.3,
      gigante: 1.6
    };
    total *= sizeMultiplier[size];
    
    // Adiciona preço da borda
    const borderPrice = {
      tradicional: 0,
      catupiry: 8,
      cheddar: 8
    };
    total += borderPrice[border];
    
    return total;
  };

  const clearOrder = () => {
    setSelectedPizza(null);
    setSelectedIngredients([]);
    setSize('media');
    setBorder('tradicional');
    setDeliveryAddress('');
    setPaymentMethod('');
  };

  return (
    <OrderContext.Provider
      value={{
        selectedPizza,
        setSelectedPizza,
        selectedIngredients,
        addIngredient,
        removeIngredient,
        size,
        setSize,
        border,
        setBorder,
        deliveryAddress,
        setDeliveryAddress,
        paymentMethod,
        setPaymentMethod,
        getTotalPrice,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return context;
}
