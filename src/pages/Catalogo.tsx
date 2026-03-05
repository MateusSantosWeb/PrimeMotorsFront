import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Search } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useVeiculoStore } from '../store/veiculoStore';

export default function Catalogo() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { veiculos, fetchVeiculos, isLoading } = useVeiculoStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMarca, setFilterMarca] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchVeiculos();
  }, [user, navigate, fetchVeiculos]);

  const marcas = useMemo(
    () => Array.from(new Set(veiculos.map((item) => item.marca))).sort(),
    [veiculos],
  );

  const filteredVeiculos = useMemo(() => {
    return veiculos.filter((item) => {
      const matchSearch =
        item.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.modelo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchMarca = !filterMarca || item.marca === filterMarca;
      return matchSearch && matchMarca && item.disponivel;
    });
  }, [veiculos, searchTerm, filterMarca]);

  return (
    <div className="app-bg">
      <div className="app-shell">
        <header className="app-topbar">
          <div>
            <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
              <ArrowLeft size={16} />
              Voltar
            </button>
            <h1 className="app-title" style={{ marginTop: '0.7rem' }}>Catálogo de Veículos</h1>
            <p className="app-subtitle">Explore os veículos disponíveis com filtros rápidos.</p>
          </div>
        </header>

        <section className="glass-card" style={{ marginBottom: '1rem' }}>
          <h2 className="section-title">Filtros</h2>
          <div className="form-grid">
            <div>
              <label className="field-label">Busca por marca ou modelo</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  className="field-control"
                  style={{ paddingLeft: '2.1rem' }}
                  placeholder="Ex.: Civic, Corolla, Fiat..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="field-label">Marca</label>
              <select className="field-control" value={filterMarca} onChange={(e) => setFilterMarca(e.target.value)}>
                <option value="">Todas as marcas</option>
                {marcas.map((marca) => (
                  <option key={marca} value={marca}>{marca}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="glass-card">
          <h2 className="section-title">Resultados</h2>
          {isLoading ? (
            <div className="empty-state">Carregando catálogo...</div>
          ) : filteredVeiculos.length === 0 ? (
            <div className="empty-state">Nenhum veículo encontrado com os filtros atuais.</div>
          ) : (
            <div className="cards-grid catalog-grid">
              {filteredVeiculos.map((veiculo) => (
                <article className="item-card" key={veiculo.id}>
                  {veiculo.fotoUrl ? (
                    <img
                      src={veiculo.fotoUrl}
                      alt={`${veiculo.marca} ${veiculo.modelo}`}
                      style={{ width: '100%', height: '170px', objectFit: 'cover', borderRadius: '0.8rem', marginBottom: '0.8rem' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '170px', borderRadius: '0.8rem', background: 'rgba(148,163,184,0.12)', display: 'grid', placeItems: 'center', marginBottom: '0.8rem' }}>
                      <Car size={26} color="#94a3b8" />
                    </div>
                  )}
                  <h3>{veiculo.marca} {veiculo.modelo}</h3>
                  <p>{veiculo.ano} • {veiculo.cor}</p>
                  <p style={{ marginTop: '0.45rem', color: '#fda4af', fontWeight: 700 }}>
                    R$ {veiculo.preco.toLocaleString('pt-BR')}
                  </p>
                  <p style={{ marginTop: '0.35rem' }}>{veiculo.km.toLocaleString('pt-BR')} km</p>
                  {veiculo.descricao && <p style={{ marginTop: '0.45rem' }}>{veiculo.descricao}</p>}
                  <button className="btn-primary" style={{ marginTop: '0.8rem', width: '100%' }}>
                    Entrar em contato
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
