import { useState } from 'react';
import { useNavigate } from 'react-router';
import imgImage2 from "figma:asset/bb52a50e47566e6ed60af9af071e633767caedde.png";
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { Eye, EyeOff, User, Phone, MapPin, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (formData.password !== formData.confirmPassword) {
      toast.error('As senhas não coincidem');
      return;
    }
    if (formData.name && formData.email && formData.password && formData.phone && formData.address) {
      // Salvar usuário no localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Verificar se email já existe
      const emailExists = users.some((user: any) => user.email === formData.email);
      if (emailExists) {
        toast.error('Este email já está cadastrado');
        return;
      }

      // Adicionar novo usuário
      users.push({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        password: formData.password
      });
      
      localStorage.setItem('users', JSON.stringify(users));
      toast.success('Conta criada com sucesso!');
      navigate('/home');
    } else {
      toast.error('Por favor, preencha todos os campos');
    }
  };

  return (
    <div className="bg-[#2a2a2a] relative min-h-screen w-full flex flex-col items-center overflow-x-hidden">
      {/* Background Image */}
      <div className="absolute h-full w-full left-0 top-0 overflow-hidden opacity-30">
        <img 
          alt="" 
          className="absolute inset-0 max-w-none object-cover pointer-events-none h-full w-auto min-w-full" 
          src={imgImage2} 
        />
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="absolute left-4 top-4 text-white hover:text-[#008993] transition-colors z-10"
      >
        <ArrowLeft size={32} />
      </button>

      {/* Logo */}
      <div className="relative w-full max-w-[364px] h-[200px] mt-8 px-4">
        <img 
          alt="Freddy Fazbear's Pizza Place" 
          className="w-full h-full object-contain pointer-events-none" 
          src={imgImage1} 
        />
      </div>

      {/* Form Container */}
      <div className="relative w-full max-w-[333px] px-4 mt-4 space-y-4">
        {/* Name Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            NOME COMPLETO
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Seu nome completo"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <User size={20} className="text-[#1D1B20]" />
            </div>
          </div>
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            EMAIL
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="exemplo@gmail.com"
            className="bg-white w-full rounded-lg px-4 py-3 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
          />
        </div>

        {/* Phone Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            TELEFONE
          </label>
          <div className="relative">
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="(00) 00000-0000"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Phone size={20} className="text-[#1D1B20]" />
            </div>
          </div>
        </div>

        {/* Address Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            ENDEREÇO DE ENTREGA
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Rua, número, bairro, cidade"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <MapPin size={20} className="text-[#1D1B20]" />
            </div>
          </div>
        </div>

        {/* Password Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            SENHA
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Crie uma senha segura"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-[#1e1e1e] placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff size={20} className="text-[#1e1e1e]" />
              ) : (
                <Eye size={20} className="text-[#1e1e1e]" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            CONFIRMAR SENHA
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="Confirme sua senha"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-[#1e1e1e] placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showConfirmPassword ? (
                <EyeOff size={20} className="text-[#1e1e1e]" />
              ) : (
                <Eye size={20} className="text-[#1e1e1e]" />
              )}
            </button>
          </div>
        </div>

        {/* Register Button */}
        <div className="pt-4 pb-8">
          <button
            onClick={handleRegister}
            className="bg-[#458130] hover:bg-[#3d7129] active:bg-[#356222] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-3 rounded-full transition-colors w-full"
          >
            CRIAR CONTA
          </button>
        </div>
      </div>
    </div>
  );
}