import { useNavigate } from 'react-router';
import { Package, ShoppingCart, Users, TrendingUp, LogOut } from 'lucide-react';

export function Home() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Produtos', value: '156', icon: Package, color: 'bg-purple-500' },
    { label: 'Vendas', value: '2.341', icon: ShoppingCart, color: 'bg-purple-600' },
    { label: 'Clientes', value: '892', icon: Users, color: 'bg-purple-700' },
    { label: 'Receita', value: 'R$ 45.2K', icon: TrendingUp, color: 'bg-purple-800' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-3xl text-purple-700">Ecoflux</h1>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-purple-700 transition-colors"
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-gray-800 mb-2">
            Bem-vindo ao Ecoflux
          </h2>
          <p className="text-gray-600">Gerencie seus produtos e vendas de forma eficiente</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
              <p className="text-gray-600 text-sm">{stat.label}</p>
              <p className="text-gray-800 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-6">Ações Rápidas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/cadastro-produtos')}
              className="bg-purple-600 text-white px-6 py-4 rounded-lg hover:bg-purple-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <Package className="inline-block mr-2" size={20} />
              Cadastrar Produto
            </button>
            <button className="bg-white border-2 border-purple-600 text-purple-600 px-6 py-4 rounded-lg hover:bg-purple-50 transition-colors duration-200">
              <ShoppingCart className="inline-block mr-2" size={20} />
              Ver Vendas
            </button>
            <button className="bg-white border-2 border-purple-600 text-purple-600 px-6 py-4 rounded-lg hover:bg-purple-50 transition-colors duration-200">
              <Users className="inline-block mr-2" size={20} />
              Gerenciar Clientes
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4">Atividades Recentes</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-gray-800">Novo produto cadastrado</p>
                <p className="text-gray-500 text-sm">Há 2 horas</p>
              </div>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Produto</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-gray-800">Venda realizada - R$ 1.299,00</p>
                <p className="text-gray-500 text-sm">Há 5 horas</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Venda</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-gray-800">Novo cliente cadastrado</p>
                <p className="text-gray-500 text-sm">Há 1 dia</p>
              </div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Cliente</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
