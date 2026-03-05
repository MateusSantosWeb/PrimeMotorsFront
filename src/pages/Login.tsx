import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Car, Mail, Lock, AlertCircle, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [localError, setLocalError] = useState('');
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (!email || !senha) {
      setLocalError('Email e senha são obrigatórios');
      return;
    }

    try {
      await login(email, senha);
      navigate('/dashboard');
    } catch (err) {
      setLocalError('Falha ao fazer login. Verifique suas credenciais.');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8">
      <div className="pointer-events-none absolute -left-16 top-16 h-56 w-56 rounded-full bg-red-500/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 right-8 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-sm text-slate-200">
            <Car className="h-4 w-4 text-red-400" />
            Sistema de gestão PrimeMotors
          </div>
          <h1 className="auth-title text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Bem-vindo de volta</h1>
          <p className="mt-2 text-slate-400">Acesse sua conta e continue gerenciando sua revenda.</p>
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
                  placeholder="Sua senha"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-4 text-base font-bold text-white shadow-lg shadow-red-600/30 transition hover:from-red-400 hover:to-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-slate-300" />
            Conexão segura com autenticação JWT
          </div>

          <p className="mt-6 text-center text-sm text-slate-300">
            Não tem conta?{' '}
            <Link to="/register" className="font-semibold text-red-300 transition hover:text-red-200">
              Cadastre-se aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
