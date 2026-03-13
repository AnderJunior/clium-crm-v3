import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { CliumLogo } from '@/components/CliumLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Eye, EyeOff, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

type AuthMode = 'login' | 'signup' | 'forgot' | 'reset';

const emailSchema = z.string().email('Email inválido');
const passwordSchema = z.string().min(6, 'Senha deve ter pelo menos 6 caracteres');

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { signIn, signUp, resetPassword, updatePassword, checkEmailExists, user, loading, isAdmin } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string; name?: string }>({});
  const [passwordResetSuccess, setPasswordResetSuccess] = useState(false);
  const [passwordUpdateSuccess, setPasswordUpdateSuccess] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Carrossel de depoimentos
  const testimonials = [
    {
      image: '/mulher-da-capa.jpg',
      quote: 'Simplesmente todas as ferramentas que minha equipe e eu precisamos.',
      name: 'Maria Silva',
      role: 'Diretora de Marketing Digital'
    },
    {
      image: '/homem-da-capa.jpg',
      quote: 'Aumentamos nossa produtividade em 300% usando o Clium. Resultados incríveis!',
      name: 'João Santos',
      role: 'CEO da TechSolutions'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out primeiro
      setOpacity(0.5);
      
      // Após fade out, troca slide e faz fade in
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
        // Pequeno delay para garantir que o React atualizou o DOM
        setTimeout(() => {
          setOpacity(1);
        }, 10);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);


  useEffect(() => {
    // Não redirecionar se estiver em modo reset (redefinição de senha)
    if (!loading && user && mode !== 'reset') {
      navigate(isAdmin ? '/admin/dashboard' : '/');
    }
  }, [user, loading, isAdmin, navigate, mode]);

  useEffect(() => {
    const urlMode = searchParams.get('mode');
    // Verificar se há hash de redefinição de senha na URL
    // O Supabase adiciona #access_token=...&type=recovery quando o usuário clica no link
    const hash = window.location.hash;
    const hashParams = new URLSearchParams(hash.substring(1));
    const type = hashParams.get('type');
    
    if (urlMode === 'signup') {
      setMode('signup');
    } else if (urlMode === 'forgot') {
      setMode('forgot');
    } else if (urlMode === 'reset' || type === 'recovery') {
      // Se há um hash de recovery, o usuário está tentando redefinir a senha
      setMode('reset');
    } else {
      setMode('login');
    }
  }, [searchParams]);

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (mode !== 'reset' && mode !== 'forgot') {
      try {
        emailSchema.parse(email);
      } catch {
        newErrors.email = 'Email inválido';
      }
    }
    if (mode !== 'forgot') {
      try {
        passwordSchema.parse(password);
      } catch {
        newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
      }
    }
    if (mode === 'reset') {
      if (password !== confirmPassword) {
        newErrors.confirmPassword = 'As senhas não coincidem';
      }
    }
    if (mode === 'signup' && !fullName.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) {
          // Traduzir mensagens de erro comuns do Supabase
          let errorMessage = error.message;
          if (error.message.toLowerCase().includes('invalid login') || error.message.toLowerCase().includes('invalid credentials')) {
            errorMessage = 'Email ou senha incorretos';
          } else if (error.message.toLowerCase().includes('rate limit')) {
            errorMessage = 'Muitas tentativas. Por favor, tente novamente mais tarde.';
          } else if (error.message.toLowerCase().includes('email')) {
            errorMessage = 'Erro ao fazer login. Por favor, tente novamente.';
          }
          toast.error(errorMessage);
        } else {
          toast.success('Bem-vindo de volta!');
        }
      } else if (mode === 'signup') {
        const { error, needsEmailConfirmation } = await signUp(email, password, fullName);
        if (error) {
          // Traduzir mensagens de erro comuns do Supabase
          let errorMessage = error.message;
          if (error.message.toLowerCase().includes('already registered') || error.message.toLowerCase().includes('already exists')) {
            errorMessage = 'Este email já está cadastrado';
          } else if (error.message.toLowerCase().includes('rate limit') || error.message.toLowerCase().includes('email rate limit exceeded')) {
            errorMessage = 'Limite de envio de e-mail excedido. Por favor, tente novamente mais tarde.';
          } else if (error.message.toLowerCase().includes('email')) {
            errorMessage = 'Erro ao criar conta. Por favor, tente novamente.';
          }
          toast.error(errorMessage);
        } else {
          // Se precisa confirmar e-mail, mostrar mensagem de sucesso na tela
          if (needsEmailConfirmation) {
            setSignupSuccess(true);
            setErrors({});
          } else {
            // Se não precisa confirmar (auto-confirmado), navegar normalmente
            toast.success('Conta criada com sucesso!');
          }
        }
      } else if (mode === 'forgot') {
        // Verificar se o email existe antes de enviar
        const { exists, error: checkError } = await checkEmailExists(email);
        
        if (checkError) {
          toast.error('Erro ao verificar email. Tente novamente.');
          return;
        }
        
        if (!exists) {
          setErrors({ email: 'E-mail não encontrado. Por favor, tente novamente.' });
          return;
        }
        
        // Se o email existe, enviar instruções
        const { error } = await resetPassword(email);
        if (error) {
          // Traduzir mensagens de erro comuns do Supabase
          let errorMessage = error.message;
          if (error.message.toLowerCase().includes('rate limit') || error.message.toLowerCase().includes('email rate limit exceeded')) {
            errorMessage = 'Limite de envio de e-mail excedido. Por favor, tente novamente mais tarde.';
          } else if (error.message.toLowerCase().includes('email')) {
            errorMessage = 'Erro ao enviar e-mail. Por favor, tente novamente.';
          }
          toast.error(errorMessage);
        } else {
          // Mostrar mensagem de sucesso na tela
          setPasswordResetSuccess(true);
          setErrors({});
        }
      } else if (mode === 'reset') {
        // Verificar se o usuário está autenticado (necessário após clicar no link do email)
        if (!user) {
          toast.error('Sessão expirada. Por favor, solicite um novo link de redefinição.');
          return;
        }
        
        // Atualizar a senha
        const { error } = await updatePassword(password);
        if (error) {
          // Traduzir mensagens de erro comuns do Supabase
          let errorMessage = error.message;
          if (error.message.toLowerCase().includes('rate limit')) {
            errorMessage = 'Muitas tentativas. Por favor, tente novamente mais tarde.';
          } else if (error.message.toLowerCase().includes('session') || error.message.toLowerCase().includes('jwt')) {
            errorMessage = 'Sessão expirada. Por favor, solicite um novo link de redefinição.';
          } else {
            errorMessage = 'Erro ao redefinir senha. Por favor, tente novamente.';
          }
          toast.error(errorMessage);
        } else {
          // Senha atualizada com sucesso - o usuário já está autenticado após clicar no link
          toast.success('Senha redefinida com sucesso!');
          // Navegar para a página principal (o usuário já está logado)
          navigate('/');
        }
      }
    } catch {
      toast.error('Erro inesperado. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Resetar estado de sucesso quando mudar de modo
  useEffect(() => {
    if (mode !== 'forgot') {
      setPasswordResetSuccess(false);
    }
    if (mode !== 'reset') {
      setPasswordUpdateSuccess(false);
    }
    if (mode !== 'signup') {
      setSignupSuccess(false);
    }
  }, [mode]);


  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Painel esquerdo - carrossel de depoimentos */}
      <div className="hidden lg:flex lg:w-[42%] xl:w-[40%] relative overflow-hidden rounded-r-2xl shadow-xl">
        {/* Imagem de fundo com fade */}
        <div
          key={currentSlide}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500 ease-in-out"
          style={{ 
            backgroundImage: `url(${testimonials[currentSlide].image})`,
            opacity: opacity
          }}
          aria-hidden
        />
        {/* Overlay escuro para legibilidade do texto */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo no topo */}
          <div className="flex items-center gap-2">
            <CliumLogo size={40} className="brightness-0 invert" />
            <span className="text-xl font-bold text-white">Clium</span>
          </div>
          
          {/* Conteúdo no canto inferior esquerdo */}
          <div className="mt-auto space-y-4 max-w-lg">
            <p 
              key={`quote-${currentSlide}`}
              className="text-white/95 text-xl font-bold leading-relaxed transition-opacity duration-500 ease-in-out"
              style={{ 
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
                opacity: opacity
              }}
            >
              &ldquo;{testimonials[currentSlide].quote}&rdquo;
            </p>
            <div 
              key={`info-${currentSlide}`} 
              className="transition-opacity duration-500 ease-in-out"
              style={{ opacity: opacity }}
            >
              <p 
                className="text-white font-semibold"
                style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)' }}
              >
                {testimonials[currentSlide].name}
              </p>
              <p 
                className="text-white/80 text-sm"
                style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)' }}
              >
                {testimonials[currentSlide].role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Painel direito - formulário */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-[420px]">
          {/* Logo mobile */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <CliumLogo size={36} />
            <span className="text-2xl font-bold text-black">Clium</span>
          </div>

          {/* Logo acima do título */}
          <div className="flex justify-center mb-6">
            <CliumLogo size={48} />
          </div>

          {!passwordResetSuccess && !passwordUpdateSuccess && !signupSuccess && (
            <>
              <h1 className={`text-2xl sm:text-3xl font-bold text-black text-center ${mode === 'forgot' ? 'mb-2' : mode === 'reset' ? 'mb-2' : 'mb-8'}`}>
                {mode === 'login' && 'Bem-vindo de volta ao Clium'}
                {mode === 'signup' && 'Crie sua conta'}
                {mode === 'forgot' && 'Esqueceu sua senha?'}
                {mode === 'reset' && 'Altere sua senha'}
              </h1>
              {mode === 'forgot' && (
                <p className="text-neutral-600 mb-8 text-[15px] leading-relaxed text-center">
                  Enviaremos instruções para redefinir sua senha.
                </p>
              )}
              {mode === 'reset' && (
                <p className="text-neutral-600 mb-8 text-[15px] leading-relaxed text-center">
                  Digite sua nova senha abaixo.
                </p>
              )}
            </>
          )}

          {passwordUpdateSuccess ? (
            <div className="space-y-6">
              {/* Mensagem de sucesso após atualizar senha */}
              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#100F29] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-neutral-900 mb-2">
                      Senha redefinida com sucesso!
                    </h2>
                    <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                      Sua senha foi atualizada. Agora você pode fazer login com sua nova senha.
                    </p>
                  </div>
                </div>
              </div>

              {/* Botão Fazer Login */}
              <Button
                type="button"
                onClick={() => {
                  setMode('login');
                  setPasswordUpdateSuccess(false);
                  setPassword('');
                  setConfirmPassword('');
                }}
                variant={undefined}
                className="w-full h-12 text-base font-medium !bg-[#100F29] hover:!bg-[#21244B] !text-white rounded-lg"
              >
                Fazer Login
              </Button>
            </div>
          ) : signupSuccess ? (
            <div className="space-y-6">
              {/* Mensagem de sucesso após criar conta */}
              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#100F29] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-neutral-900 mb-2">
                      Conta criada com sucesso!
                    </h2>
                    <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                      Enviamos um e-mail de confirmação para <strong>{email}</strong>. Por favor, verifique sua caixa de entrada e clique no link para confirmar sua conta.
                    </p>
                    <p className="text-neutral-600 text-sm">
                      Ainda não recebeu o e-mail? Verifique sua pasta de spam.
                    </p>
                  </div>
                </div>
              </div>

              {/* Botão Fazer Login */}
              <Button
                type="button"
                onClick={() => {
                  setMode('login');
                  setSignupSuccess(false);
                  setEmail('');
                  setPassword('');
                  setFullName('');
                }}
                variant={undefined}
                className="w-full h-12 text-base font-medium !bg-[#100F29] hover:!bg-[#21244B] !text-white rounded-lg"
              >
                Fazer Login
              </Button>
            </div>
          ) : passwordResetSuccess ? (
            <div className="space-y-6">
              {/* Mensagem de sucesso */}
              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#100F29] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-neutral-900 mb-2">
                      Tudo pronto!
                    </h2>
                    <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                      Se o seu endereço de e-mail existir em nosso sistema, você receberá um e-mail com um link para redefinir sua senha.
                    </p>
                    <p className="text-neutral-600 text-sm">
                      Ainda não recebeu o e-mail? Verifique sua pasta de spam{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setPasswordResetSuccess(false);
                          setEmail('');
                        }}
                        className="text-[#100F29] font-medium underline underline-offset-2 hover:text-[#21244B]"
                      >
                        ou tente novamente
                      </button>
                    </p>
                  </div>
                </div>
              </div>

              {/* Botão Fazer Login */}
              <Button
                type="button"
                onClick={() => setMode('login')}
                variant={undefined}
                className="w-full h-12 text-base font-medium !bg-[#100F29] hover:!bg-[#21244B] !text-white rounded-lg"
              >
                Fazer Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-black">Nome completo</label>
                <Input
                  type="text"
                  placeholder="Seu nome"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`h-11 bg-white border-neutral-300 text-black placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 rounded-lg ${errors.name ? 'border-destructive' : ''}`}
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
            )}

            {mode !== 'reset' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-black">Email</label>
                <Input
                  type="email"
                  placeholder={mode === 'forgot' ? 'seu@email.com' : 'seu@email.com'}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Limpar erro quando o usuário começar a digitar
                    if (errors.email) {
                      setErrors({ ...errors, email: undefined });
                    }
                  }}
                  className={`h-11 bg-white border-neutral-300 text-black placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 rounded-lg ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
            )}

            {mode !== 'forgot' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-black">Senha</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) {
                          setErrors({ ...errors, password: undefined });
                        }
                      }}
                      className={`h-11 bg-white border-neutral-300 text-black placeholder:text-neutral-500 pr-11 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 rounded-lg ${errors.password ? 'border-destructive' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-black/70 hover:text-black"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                </div>

                {mode === 'reset' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-black">Confirmar senha</label>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (errors.confirmPassword) {
                            setErrors({ ...errors, confirmPassword: undefined });
                          }
                        }}
                        className={`h-11 bg-white border-neutral-300 text-black placeholder:text-neutral-500 pr-11 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 rounded-lg ${errors.confirmPassword ? 'border-destructive' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-black/70 hover:text-black"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                  </div>
                )}
              </>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-sm text-[#9E64F7] font-medium transition-colors underline-offset-2 hover:underline"
                >
                  Esqueci minha senha
                </button>
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              variant={undefined}
              className="w-full h-12 text-base font-medium !bg-[#100F29] hover:!bg-[#21244B] !text-white rounded-lg"
            >
              {isSubmitting ? (
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  {mode === 'login' && 'Entrar'}
                  {mode === 'signup' && 'Criar conta'}
                  {mode === 'forgot' && 'Enviar instruções'}
                  {mode === 'reset' && 'Redefinir senha'}
                </>
              )}
            </Button>


            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setPasswordResetSuccess(false);
                  setErrors({});
                }}
                className="flex items-center justify-center gap-2 text-sm text-black font-medium w-full underline-offset-2 hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </button>
            )}
          </form>
          )}

          {mode !== 'forgot' && mode !== 'reset' && (
            <p className="mt-8 text-center text-sm text-black">
              {mode === 'login' ? (
                <>
                  Não tem uma conta?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="text-black font-semibold underline-offset-2 hover:underline"
                  >
                    Cadastre-se
                  </button>
                </>
              ) : (
                <>
                  Já tem uma conta?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-black font-semibold underline-offset-2 hover:underline"
                  >
                    Entrar
                  </button>
                </>
              )}
            </p>
          )}

          <p className="mt-8 text-center text-xs text-black">© Clium</p>
        </div>
      </div>
    </div>
  );
}
