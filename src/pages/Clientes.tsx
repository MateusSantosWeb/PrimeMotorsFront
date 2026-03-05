import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useClienteStore, type Cliente } from '../store/clienteStore';

export default function Clientes() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { clientes, fetchClientes, isLoading, criarCliente, deletarCliente, error } = useClienteStore();
  const [showForm, setShowForm] = useState(false);
  const [localError, setLocalError] = useState('');
  const [formData, setFormData] = useState<Omit<Cliente, 'id'>>({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    endereco: '',
    cidade: '',
    estado: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchClientes();
  }, [user, navigate, fetchClientes]);

  const formatCpf = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    return digits
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError('');
    const cpfOk = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(formData.cpf);
    if (!cpfOk) {
      setLocalError('CPF inválido. Use o formato 000.000.000-00');
      return;
    }
    if (!formData.telefone.trim()) {
      setLocalError('Telefone é obrigatório.');
      return;
    }

    try {
      await criarCliente(formData);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        cpf: '',
        endereco: '',
        cidade: '',
        estado: '',
      });
      setShowForm(false);
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja deletar este cliente?')) return;
    try {
      await deletarCliente(id);
    } catch (error) {
      console.error('Erro ao deletar cliente:', error);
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
            <h1 className="app-title" style={{ marginTop: '0.7rem' }}>Gerenciar Clientes</h1>
            <p className="app-subtitle">Cadastro e manutenção da base de clientes.</p>
          </div>
          <div className="app-actions">
            <button className="btn-primary" onClick={() => setShowForm((value) => !value)}>
              <Plus size={16} />
              {showForm ? 'Fechar formulário' : 'Novo Cliente'}
            </button>
          </div>
        </header>

        {showForm && (
          <section className="glass-card" style={{ marginBottom: '1rem' }}>
            <h2 className="section-title">Cadastrar cliente</h2>
            {(localError || error) && (
              <div style={{ marginBottom: '0.75rem', border: '1px solid rgba(248,113,113,0.4)', background: 'rgba(244,63,94,0.1)', color: '#fecaca', borderRadius: '0.75rem', padding: '0.6rem 0.8rem' }}>
                {localError || error}
              </div>
            )}
            <form className="form-grid" onSubmit={handleSubmit}>
              <div>
                <label className="field-label">Nome completo</label>
                <input className="field-control" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">Email</label>
                <input className="field-control" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">Telefone</label>
                <input className="field-control" value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} required />
              </div>
              <div>
                <label className="field-label">CPF</label>
                <input
                  className="field-control"
                  value={formData.cpf}
                  onChange={(e) => setFormData({ ...formData, cpf: formatCpf(e.target.value) })}
                  placeholder="000.000.000-00"
                  required
                />
              </div>
              <div className="form-col-2">
                <label className="field-label">Endereço</label>
                <input className="field-control" value={formData.endereco} onChange={(e) => setFormData({ ...formData, endereco: e.target.value })} />
              </div>
              <div>
                <label className="field-label">Cidade</label>
                <input className="field-control" value={formData.cidade} onChange={(e) => setFormData({ ...formData, cidade: e.target.value })} />
              </div>
              <div>
                <label className="field-label">Estado</label>
                <input className="field-control" value={formData.estado} onChange={(e) => setFormData({ ...formData, estado: e.target.value })} />
              </div>
              <div className="form-col-2" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button className="btn-primary" type="submit" disabled={isLoading}>
                  {isLoading ? 'Salvando...' : 'Salvar Cliente'}
                </button>
                <button className="btn-secondary" type="button" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="glass-card">
          <h2 className="section-title">Lista de clientes</h2>
          {isLoading ? (
            <div className="empty-state">Carregando clientes...</div>
          ) : clientes.length === 0 ? (
            <div className="empty-state">
              <Users size={24} style={{ marginBottom: '0.5rem', opacity: 0.8 }} />
              <p>Nenhum cliente cadastrado.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Telefone</th>
                    <th>CPF</th>
                    <th>Cidade</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>{cliente.nome}</td>
                      <td>{cliente.email}</td>
                      <td>{cliente.telefone || '-'}</td>
                      <td>{cliente.cpf || '-'}</td>
                      <td>{cliente.cidade || '-'}</td>
                      <td>
                        <button className="btn-primary" onClick={() => handleDelete(cliente.id)} title="Excluir cliente">
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
