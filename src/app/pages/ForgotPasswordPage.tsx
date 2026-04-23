import { useState } from 'react';
import { useNavigate } from 'react-router';
import imgImage2 from "figma:asset/bb52a50e47566e6ed60af9af071e633767caedde.png";
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";
import { Eye, EyeOff, User, Phone, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'identify' | 'verify' | 'reset'>('identify');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleEmailSubmit = () => {
    if (!email) {
      toast.error('Por favor, insira seu email');
      return;
    }

    // Verificar se o email existe
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = users.some((user: any) => user.email === email);

    if (!userExists) {
      toast.error('Email não encontrado. Verifique se você já possui cadastro.');
      return;
    }

    setStep('verify');
  };

  const handleVerifySubmit = () => {
    if (!name || !phone) {
      toast.error('Por favor, preencha todos os campos de verificação');
      return;
    }

    // Verificar se os dados correspondem ao usuário
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => 
      u.email === email && 
      u.name.toLowerCase() === name.toLowerCase() && 
      u.phone === phone
    );

    if (!user) {
      toast.error('Os dados informados não correspondem ao cadastro. Verifique seu nome completo e telefone.');
      return;
    }

    setStep('reset');
  };

  const handlePasswordReset = () => {
    if (newPassword !== confirmPassword) {
      toast.error('As senhas não coincidem');
      return;
    }
    
    if (!newPassword || !confirmPassword) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    // Atualizar a senha no localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.email === email);
    
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      toast.success('Senha alterada com sucesso!');
      navigate('/');
    } else {
      toast.error('Erro ao alterar senha. Tente novamente.');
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
      <div className="relative w-full max-w-[333px] px-4 mt-8 space-y-6">
        {step === 'identify' ? (
          <>
            {/* Title */}
            <div className="text-center mb-2">
              <h2 className="font-['Inter',sans-serif] text-[20px] text-white mb-2">
                Recuperar Senha
              </h2>
              <p className="font-['Inter',sans-serif] text-[14px] text-white/80">
                Digite seu email para iniciar a recuperação
              </p>
            </div>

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

            {/* Submit Button */}
            <div className="pt-6">
              <button
                onClick={handleEmailSubmit}
                className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-3 rounded-full transition-colors w-full"
              >
                CONTINUAR
              </button>
            </div>
          </>
        ) : step === 'verify' ? (
          <>
            {/* Information Text */}
            <div className="bg-[#008993]/20 border border-[#008993] rounded-lg p-4 mb-2">
              <p className="font-['Inter',sans-serif] text-[14px] text-white text-center">
                Para sua segurança, confirme os dados cadastrados
              </p>
            </div>

            {/* Email Display */}
            <div className="flex flex-col gap-2">
              <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
                EMAIL
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  disabled
                  className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black opacity-60 cursor-not-allowed"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <User size={20} className="text-[#1D1B20]" />
                </div>
              </div>
            </div>

            {/* Name Input */}
            <div className="flex flex-col gap-2">
              <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
                Nome Completo
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome completo"
                  className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <User size={20} className="text-[#1D1B20]" />
                </div>
              </div>
            </div>

            {/* Phone Input */}
            <div className="flex flex-col gap-2">
              <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
                Telefone
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Digite seu telefone"
                  className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Phone size={20} className="text-[#1D1B20]" />
                </div>
              </div>
            </div>

            {/* Verify Button */}
            <div className="pt-6">
              <button
                onClick={handleVerifySubmit}
                className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-3 rounded-full transition-colors w-full"
              >
                Verificar
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Email Display */}
            <div className="flex flex-col gap-2">
              <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
                EMAIL
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  disabled
                  className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black opacity-60 cursor-not-allowed"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <User size={20} className="text-[#1D1B20]" />
                </div>
              </div>
            </div>

            {/* New Password Input */}
            <div className="flex flex-col gap-2">
              <label className="font-['Inter',sans-serif] font-normal text-[16px] text-white">
                Nova Senha
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Digite sua nova senha"
                  className="bg-white w-full rounded-lg px-4 py-3 pr-12 text-[16px] text-black placeholder:text-black placeholder:opacity-49 focus:outline-none focus:ring-2 focus:ring-[#008993]"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showNewPassword ? (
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
                Confirmar Senha
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirme sua nova senha"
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

            {/* Reset Button */}
            <div className="pt-6">
              <button
                onClick={handlePasswordReset}
                className="bg-[#008993] hover:bg-[#007580] active:bg-[#006169] font-['SF_Pro',sans-serif] font-normal text-[15px] text-white px-6 py-3 rounded-full transition-colors w-full"
              >
                Alterar Senha
              </button>
            </div>
          </>
        )}
      </div>

      {/* Bottom Spacing */}
      <div className="h-20" />
    </div>
  );
}