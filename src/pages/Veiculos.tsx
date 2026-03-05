import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Edit2, Plus, Trash2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useVeiculoStore, type Veiculo } from '../store/veiculoStore';

export default function Veiculos() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { veiculos, fetchVeiculos, isLoading, criarVeiculo, atualizarVeiculo, deletarVeiculo, error } = useVeiculoStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [localError, setLocalError] = useState('');
  const [formData, setFormData] = useState<Omit<Veiculo, 'id'>>({
    marca: '',
    modelo: '',
    ano: new Date().getFullYear(),
    cor: '',
    preco: 0,
    km: 0,
    disponivel: true,
    descricao: '',
    fotoUrl: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchVeiculos();
  }, [user, navigate, fetchVeiculos]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError('');
    try {
      if (editingId) {
        await atualizarVeiculo(editingId, formData);
      } else {
        await criarVeiculo(formData);
      }
      setFormData({
        marca: '',
        modelo: '',
        ano: new Date().getFullYear(),
        cor: '',
        preco: 0,
        km: 0,
        disponivel: true,
        descricao: '',
        fotoUrl: '',
      });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      console.error('Erro ao salvar veículo:', error);
      setLocalError('Falha ao salvar veículo.');
    }
  };

  const handleEdit = (veiculo: Veiculo) => {
    setLocalError('');
    setEditingId(veiculo.id);
    setFormData({
      marca: veiculo.marca,
      modelo: veiculo.modelo,
      ano: veiculo.ano,
      cor: veiculo.cor,
      preco: veiculo.preco,
      km: veiculo.km,
      disponivel: veiculo.disponivel,
      descricao: veiculo.descricao || '',
      fotoUrl: veiculo.fotoUrl || '',
    });
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setLocalError('');
    setFormData({
      marca: '',
      modelo: '',
      ano: new Date().getFullYear(),
      cor: '',
      preco: 0,
      km: 0,
      disponivel: true,
      descricao: '',
      fotoUrl: '',
    });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja deletar este veículo?')) return;
    try {
      await deletarVeiculo(id);
    } catch (error) {
      console.error('Erro ao deletar veículo:', error);
    }
  };

  return (
    <div className="app-bg">
      <div className="app-shell">
        <header className="app-topbar">
          <div>
            <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
              <ArrowLeft size={16} />
              Voltar
            </button>
            <h1 className="app-title" style={{ marginTop: '0.7rem' }}>Gerenciar Veículos</h1>
            <p className="app-subtitle">Controle completo do estoque da revenda.</p>
          </div>
          <div className="app-actions">
            <button
              className="btn-primary"
              onClick={() => {
                if (showForm) {
                  handleCancelForm();
                  return;
                }
                setShowForm(true);
              }}
            >
              <Plus size={16} />
              {showForm ? 'Fechar formulário' : 'Novo Veículo'}
            </button>
          </div>
        </header>

        {showForm && (
          <section className="glass-card" style={{ marginBottom: '1rem' }}>
            <h2 className="section-title">{editingId ? 'Editar veículo' : 'Cadastrar veículo'}</h2>
            {(localError || error) && (
              <div style={{ marginBottom: '0.75rem', border: '1px solid rgba(248,113,113,0.4)', background: 'rgba(244,63,94,0.1)', color: '#fecaca', borderRadius: '0.75rem', padding: '0.6rem 0.8rem' }}>
                {localError || error}
              </div>
            )}
            <form className="form-grid" onSubmit={handleSubmit}>
              <div>
                <label className="field-label">Marca</label>
                <input className="field-control" value={formData.marca} onChange={(e) => setFormData({ ...formData, marca: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">Modelo</label>
                <input className="field-control" value={formData.modelo} onChange={(e) => setFormData({ ...formData, modelo: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">Ano</label>
                <input className="field-control" type="number" value={formData.ano} onChange={(e) => setFormData({ ...formData, ano: Number(e.target.value) })} required />
              </div>
              <div>
                <label className="field-label">Cor</label>
                <input className="field-control" value={formData.cor} onChange={(e) => setFormData({ ...formData, cor: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">Preço</label>
                <input className="field-control" type="number" value={formData.preco} onChange={(e) => setFormData({ ...formData, preco: Number(e.target.value) })} required />
              </div>
              <div>
                <label className="field-label">Quilometragem</label>
                <input className="field-control" type="number" value={formData.km} onChange={(e) => setFormData({ ...formData, km: Number(e.target.value) })} />
              </div>
              <div className="form-col-2">
                <label className="field-label">Foto (URL)</label>
                <input className="field-control" value={formData.fotoUrl} onChange={(e) => setFormData({ ...formData, fotoUrl: e.target.value })} />
              </div>
              <div className="form-col-2">
                <label className="field-label">Descrição</label>
                <textarea className="field-control" value={formData.descricao} onChange={(e) => setFormData({ ...formData, descricao: e.target.value })} />
              </div>
              <div>
                <label className="field-label">Situação</label>
                <select
                  className="field-control"
                  value={String(formData.disponivel)}
                  onChange={(e) => setFormData({ ...formData, disponivel: e.target.value === 'true' })}
                >
                  <option value="true">Disponível</option>
                  <option value="false">Vendido</option>
                </select>
              </div>
              <div className="form-col-2" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button className="btn-primary" type="submit" disabled={isLoading}>
                  {isLoading ? 'Salvando...' : editingId ? 'Atualizar Veículo' : 'Salvar Veículo'}
                </button>
                <button className="btn-secondary" type="button" onClick={handleCancelForm}>
                  Cancelar
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="glass-card">
          <h2 className="section-title">Estoque</h2>
          {isLoading ? (
            <div className="empty-state">Carregando veículos...</div>
          ) : veiculos.length === 0 ? (
            <div className="empty-state">Nenhum veículo cadastrado.</div>
          ) : (
            <div className="cards-grid vehicles-grid">
              {veiculos.map((veiculo) => (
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
                  <div style={{ marginTop: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className={`status-badge ${veiculo.disponivel ? 'status-available' : 'status-sold'}`}>
                      {veiculo.disponivel ? 'Disponível' : 'Vendido'}
                    </span>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn-secondary" type="button" title="Editar veículo" onClick={() => handleEdit(veiculo)}>
                        <Edit2 size={15} />
                      </button>
                      <button className="btn-primary" type="button" onClick={() => handleDelete(veiculo.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
