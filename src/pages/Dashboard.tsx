import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, LogOut, TrendingUp, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useClienteStore } from '../store/clienteStore';
import { useVeiculoStore } from '../store/veiculoStore';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { veiculos, fetchVeiculos } = useVeiculoStore();
  const { clientes, fetchClientes } = useClienteStore();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchVeiculos();
    fetchClientes();
  }, [user, navigate, fetchVeiculos, fetchClientes]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const veiculosDisponiveis = veiculos.filter((item) => item.disponivel).length;

  return (
    <div className="app-bg">
      <div className="app-shell">
        <header className="app-topbar">
          <div>
            <h1 className="app-title">Painel PrimeMotors</h1>
            <p className="app-subtitle">Bem-vindo, {user?.nome}. Gestão completa da revenda.</p>
          </div>
          <div className="app-actions">
            <button className="btn-secondary" onClick={handleLogout}>
              <LogOut size={16} />
              Sair
            </button>
          </div>
        </header>

        <section className="stats-grid">
          <article className="stat-card">
            <span className="stat-label">Total de Veículos</span>
            <p className="stat-value">{veiculos.length}</p>
            <span className="muted-text">Inventário completo</span>
          </article>

          <article className="stat-card">
            <span className="stat-label">Disponíveis</span>
            <p className="stat-value">{veiculosDisponiveis}</p>
            <span className="muted-text">Prontos para venda</span>
          </article>

          <article className="stat-card">
            <span className="stat-label">Clientes</span>
            <p className="stat-value">{clientes.length}</p>
            <span className="muted-text">Base cadastrada</span>
          </article>
        </section>

        <section className="glass-card">
          <h2 className="section-title">Módulos</h2>
          <div className="cards-grid">
            <article className="feature-card">
              <span className="icon-pill">
                <Car size={18} color="#93c5fd" />
              </span>
              <h3>Veículos</h3>
              <p>Cadastre, edite e controle disponibilidade do estoque.</p>
              <button className="btn-secondary" onClick={() => navigate('/veiculos')}>
                Acessar módulo
              </button>
            </article>

            <article className="feature-card">
              <span className="icon-pill">
                <Users size={18} color="#c4b5fd" />
              </span>
              <h3>Clientes</h3>
              <p>Mantenha dados dos clientes e histórico de relacionamento.</p>
              <button className="btn-secondary" onClick={() => navigate('/clientes')}>
                Acessar módulo
              </button>
            </article>

            <article className="feature-card">
              <span className="icon-pill">
                <Car size={18} color="#fda4af" />
              </span>
              <h3>Catálogo</h3>
              <p>Visualize veículos disponíveis com filtros e busca rápida.</p>
              <button className="btn-secondary" onClick={() => navigate('/catalogo')}>
                Acessar módulo
              </button>
            </article>

            <article className="feature-card">
              <span className="icon-pill">
                <TrendingUp size={18} color="#86efac" />
              </span>
              <h3>Vendas</h3>
              <p>Registre negociações e finalize vendas no sistema.</p>
              <button className="btn-secondary" onClick={() => navigate('/vendas')}>
                Acessar módulo
              </button>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
