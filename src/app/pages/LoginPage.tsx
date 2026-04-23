import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/svg-lndlorzaxc";
import imgImage2 from "figma:asset/bb52a50e47566e6ed60af9af071e633767caedde.png";
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { Eye, EyeOff, User } from 'lucide-react';
import { toast } from 'sonner';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Validação com localStorage
    if (!email || !password) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      // Salvar usuário logado
      localStorage.setItem('currentUser', JSON.stringify(user));
      toast.success('Login realizado com sucesso!');
      navigate('/home');
    } else {
      toast.error('Email ou senha incorretos');
    }
  };

  const handleRegister = () => {
    navigate('/register');
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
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

      {/* Logo */}
      <div className="relative w-full max-w-[388px] h-[271px] mt-12 px-4">
        <img 
          alt="Freddy Fazbear's Pizza Place" 
          className="w-full h-full object-contain pointer-events-none" 
          src={imgImage1} 
        />
      </div>

      {/* Form Container */}
      <div className="relative w-full max-w-[333px] px-4 mt-8 space-y-6">
        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
            EMAIL
          </label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@gmail.com"
              className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <User size={20} className="text-[#1D1B20]" />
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="insira sua senha"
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

        {/* Forgot Password */}
        <button
          onClick={handleForgotPassword}
          className="font-['Inter',sans-serif] font-normal text-[16px] text-white hover:text-[#008993] transition-colors"
        >
          Esqueci Minha Senha
        </button>

        {/* Buttons */}
        <div className="flex gap-4 pt-6">
          <button
            onClick={handleLogin}
            className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-2 rounded-full transition-colors flex-1"
          >
            LOGIN
          </button>
          <button
            onClick={handleRegister}
            className="bg-[#458130] hover:bg-[#3d7129] active:bg-[#356222] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-2 rounded-full transition-colors flex-1"
          >
            CRIAR UMA CONTA
          </button>
        </div>
      </div>

      {/* Bottom Spacing */}
      <div className="h-20" />
    </div>
  );
}