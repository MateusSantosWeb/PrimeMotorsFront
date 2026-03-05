# PrimeMotors Frontend

Interface profissional de revenda de veículos desenvolvida com React + TypeScript.

## 🚀 Tecnologias

- **React 19** - Framework UI
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Lucide React** - Icons

## 📋 Funcionalidades

### Autenticação
- Login de usuários
- Registro de novos usuários
- Autenticação JWT
- Rotas protegidas

### Dashboard
- Estatísticas gerais
- Navegação para módulos
- Bem-vindo personalizado

### Gerenciamento de Veículos
- Listar todos os veículos
- Criar novos veículos
- Editar informações
- Deletar veículos
- Filtros e busca

### Gerenciamento de Clientes
- Listar clientes
- Criar novos clientes
- Editar informações
- Deletar clientes
- Tabela com informações detalhadas

### Catálogo Público
- Visualizar veículos disponíveis
- Filtrar por marca
- Buscar por modelo
- Informações detalhadas

## 🔧 Instalação

```bash
# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com a URL da API
```

## 🏃 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview do build
pnpm preview
```

## 📁 Estrutura do Projeto

```
src/
├── pages/           # Páginas da aplicação
├── components/      # Componentes reutilizáveis
├── store/          # Zustand stores (estado global)
├── App.tsx         # Configuração de rotas
└── index.css       # Estilos globais
```

## 🔌 Integração com API

A aplicação se conecta com a API PrimeMotorsBack através de:

- **URL Base**: `http://localhost:5000/api` (configurável em `.env`)
- **Autenticação**: JWT Bearer Token
- **Headers**: `Authorization: Bearer {token}`

### Endpoints Utilizados

- `POST /usuario/login` - Login
- `POST /usuario/register` - Registro
- `GET /veiculo` - Listar veículos
- `POST /veiculo` - Criar veículo
- `PUT /veiculo/{id}` - Atualizar veículo
- `DELETE /veiculo/{id}` - Deletar veículo
- `GET /cliente` - Listar clientes
- `POST /cliente` - Criar cliente
- `PUT /cliente/{id}` - Atualizar cliente
- `DELETE /cliente/{id}` - Deletar cliente

## 🎨 Customização

### Cores
As cores principais podem ser customizadas em `tailwind.config.js`:

```javascript
colors: {
  primary: '#1e40af',
  secondary: '#0f172a',
  accent: '#dc2626',
}
```

### Variáveis de Ambiente

```env
VITE_API_URL=http://localhost:5000/api
```

## 📦 Build

O projeto foi compilado com sucesso. O arquivo de build está em `dist/`.

Para fazer deploy:

1. Execute `pnpm build`
2. Envie o conteúdo da pasta `dist/` para seu servidor web
3. Configure seu servidor para servir `index.html` para todas as rotas (SPA)

## 🔐 Segurança

- Tokens JWT armazenados em `localStorage`
- Rotas protegidas com `ProtectedRoute`
- Validação de formulários no frontend
- CORS configurado na API

## 📝 Notas

- O frontend requer que a API PrimeMotorsBack esteja rodando
- Certifique-se de configurar a URL correta da API em `.env`
- Use um navegador moderno (Chrome, Firefox, Safari, Edge)

## 🤝 Suporte

Para problemas ou dúvidas, consulte a documentação da API em:
https://github.com/MateusSantosWeb/PrimeMotorsBACK
