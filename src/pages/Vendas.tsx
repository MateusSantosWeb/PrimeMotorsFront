import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useClienteStore } from '../store/clienteStore';
import { useVeiculoStore } from '../store/veiculoStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getApiErrorMessage(error: any): string {
  const data = error?.response?.data;
  if (typeof data === 'string' && data.trim()) return data;
  if (data?.message) return data.message;
  const validation = data?.errors;
  if (validation && typeof validation === 'object') {
    const firstKey = Object.keys(validation)[0];
    const first = firstKey ? validation[firstKey]?.[0] : null;
    if (first) return first;
  }
  return 'Falha ao registrar venda.';
}

export default function Vendas() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { clientes, fetchClientes, isLoading: clientesLoading } = useClienteStore();
  const { veiculos, fetchVeiculos, isLoading: veiculosLoading } = useVeiculoStore();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    veiculoId: 0,
    clienteId: 0,
    precoFinal: 0,
    formaDePagamento: 'PIX',
    descricao: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchClientes();
    fetchVeiculos();
  }, [user, navigate, fetchClientes, fetchVeiculos]);

  const veiculosDisponiveis = useMemo(
    () => veiculos.filter((item) => item.disponivel),
    [veiculos],
  );
  const veiculosVendidos = useMemo(
    () => veiculos.filter((item) => !item.disponivel),
    [veiculos],
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.veiculoId || !formData.clienteId) {
      setError('Selecione veículo e cliente.');
      return;
    }
    if (!formData.precoFinal || formData.precoFinal <= 0) {
      setError('Informe um preço final válido.');
      return;
    }
    if (!user?.id) {
      setError('Usuário inválido para registrar venda.');
      return;
    }

    try {
      setIsSaving(true);
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/venda`,
        {
          veiculoId: formData.veiculoId,
          clienteId: formData.clienteId,
          vendedorId: user.id,
          precoFinal: formData.precoFinal,
          formaDePagamento: formData.formaDePagamento,
          descricao: formData.descricao || null,
          status: 'Ativo',
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setSuccess(typeof response.data === 'string' ? response.data : 'Venda registrada com sucesso.');
      setFormData({
        veiculoId: 0,
        clienteId: 0,
        precoFinal: 0,
        formaDePagamento: 'PIX',
        descricao: '',
      });
      fetchVeiculos();
    } catch (requestError: any) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsSaving(false);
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
            <h1 className="app-title" style={{ marginTop: '0.7rem' }}>Registrar Venda</h1>
            <p className="app-subtitle">Conclua vendas e atualize o status do estoque automaticamente.</p>
          </div>
        </header>

        <section className="glass-card">
          <h2 className="section-title">Nova venda</h2>
          {error && (
            <div style={{ marginBottom: '0.75rem', border: '1px solid rgba(248,113,113,0.4)', background: 'rgba(244,63,94,0.1)', color: '#fecaca', borderRadius: '0.75rem', padding: '0.6rem 0.8rem' }}>
              {error}
            </div>
          )}
          {success && (
            <div style={{ marginBottom: '0.75rem', border: '1px solid rgba(74,222,128,0.45)', background: 'rgba(34,197,94,0.12)', color: '#bbf7d0', borderRadius: '0.75rem', padding: '0.6rem 0.8rem' }}>
              {success}
            </div>
          )}

          <form className="form-grid" onSubmit={handleSubmit}>
            <div>
              <label className="field-label">Veículo</label>
              <select
                className="field-control"
                value={formData.veiculoId}
                onChange={(e) => setFormData({ ...formData, veiculoId: Number(e.target.value) })}
                disabled={veiculosLoading}
                required
              >
                <option value={0}>Selecione um veículo</option>
                {veiculosDisponiveis.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.marca} {item.modelo} - R$ {item.preco.toLocaleString('pt-BR')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label">Cliente</label>
              <select
                className="field-control"
                value={formData.clienteId}
                onChange={(e) => setFormData({ ...formData, clienteId: Number(e.target.value) })}
                disabled={clientesLoading}
                required
              >
                <option value={0}>Selecione um cliente</option>
                {clientes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nome} ({item.email})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label">Preço final</label>
              <input
                className="field-control"
                type="number"
                min={0.01}
                step={0.01}
                value={formData.precoFinal}
                onChange={(e) => setFormData({ ...formData, precoFinal: Number(e.target.value) })}
                required
              />
            </div>

            <div>
              <label className="field-label">Forma de pagamento</label>
              <select
                className="field-control"
                value={formData.formaDePagamento}
                onChange={(e) => setFormData({ ...formData, formaDePagamento: e.target.value })}
              >
                <option value="PIX">PIX</option>
                <option value="Cartão">Cartão</option>
                <option value="Boleto">Boleto</option>
                <option value="Financiamento">Financiamento</option>
                <option value="Transferência">Transferência</option>
              </select>
            </div>

            <div className="form-col-2">
              <label className="field-label">Descrição</label>
              <textarea
                className="field-control"
                value={formData.descricao}
                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              />
            </div>

            <div className="form-col-2" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" type="submit" disabled={isSaving}>
                <TrendingUp size={16} />
                {isSaving ? 'Registrando...' : 'Registrar venda'}
              </button>
            </div>
          </form>
        </section>

        <section className="glass-card" style={{ marginTop: '1rem' }}>
          <h2 className="section-title">Veículos vendidos</h2>
          {veiculosVendidos.length === 0 ? (
            <div className="empty-state">Nenhum veículo vendido até o momento.</div>
          ) : (
            <div className="cards-grid vehicles-grid">
              {veiculosVendidos.map((item) => (
                <article className="item-card" key={item.id}>
                  <h3>{item.marca} {item.modelo}</h3>
                  <p>{item.ano} • {item.cor}</p>
                  <p style={{ marginTop: '0.45rem', color: '#fda4af', fontWeight: 700 }}>
                    R$ {item.preco.toLocaleString('pt-BR')}
                  </p>
                  <p style={{ marginTop: '0.35rem' }}>{item.km.toLocaleString('pt-BR')} km</p>
                  <div style={{ marginTop: '0.65rem' }}>
                    <span className="status-badge status-sold">Vendido</span>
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
