import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Car, Mail, Lock, User, AlertCircle, ShieldCheck } from 'lucide-react';

export default function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [localError, setLocalError] = useState('');
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (!nome || !email || !senha || !confirmarSenha) {
      setLocalError('Todos os campos são obrigatórios');
      return;
    }

    if (senha !== confirmarSenha) {
      setLocalError('As senhas não coincidem');
      return;
    }

    if (senha.length < 6) {
      setLocalError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    try {
      await register(email, senha, nome, confirmarSenha);
      navigate('/login');
    } catch (err) {
      setLocalError('Falha ao registrar. Tente novamente.');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8">
      <div className="pointer-events-none absolute left-6 top-20 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 right-6 h-64 w-64 rounded-full bg-red-500/20 blur-3xl" />

      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-sm text-slate-200">
            <Car className="h-4 w-4 text-red-400" />
            Crie sua conta PrimeMotors
          </div>
          <h1 className="auth-title text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Comece agora</h1>
          <p className="mt-2 text-slate-400">Configure seu acesso e gerencie toda a operação em minutos.</p>
        </div>

        <div className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-[0_20px_70px_-20px_rgba(2,6,23,0.8)] backdrop-blur sm:p-8">
          {(error || localError) && (
            <div className="mb-5 flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-3">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-300" />
              <p className="text-sm text-red-100">{error || localError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="auth-label">Nome completo</label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="auth-input"
                  placeholder="Seu nome"
                />
              </div>
            </div>

            <div>
              <label className="auth-label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-input"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="auth-label">Senha</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="auth-input"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
            </div>

            <div>
              <label className="auth-label">Confirmar senha</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                  className="auth-input"
                  placeholder="Repita a senha"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-4 text-base font-bold text-white shadow-lg shadow-red-600/30 transition hover:from-red-400 hover:to-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-slate-300" />
            Segurança de dados e autenticação protegida
          </div>

          <p className="mt-6 text-center text-sm text-slate-300">
            Já tem conta?{' '}
            <Link to="/login" className="font-semibold text-red-300 transition hover:text-red-200">
              Faça login aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
