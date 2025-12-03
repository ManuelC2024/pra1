import React, { useState } from 'react';
import { User, Convocatoria } from '../types';
import { MOCK_CONVOCATORIAS } from '../constants';
import { ConvocatoriaModal } from '../components/ConvocatoriaModal';
import { Button } from '../components/ui/Button';
import { Search, Filter, Bell, Settings, LogOut, Briefcase, User as UserIcon, MoreVertical } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [convocatorias] = useState<Convocatoria[]>(MOCK_CONVOCATORIAS);
  const [selectedConvocatoria, setSelectedConvocatoria] = useState<Convocatoria | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'open' | 'closed'>('all');

  const filtered = convocatorias.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || c.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">PC</div>
            <span className="font-bold text-slate-800 tracking-tight">PortalConvocatorias</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
            <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium">
                <Briefcase className="w-5 h-5" />
                Convocatorias
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg font-medium transition-colors">
                <UserIcon className="w-5 h-5" />
                Mi Perfil
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg font-medium transition-colors">
                <Bell className="w-5 h-5" />
                Notificaciones
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">2</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg font-medium transition-colors">
                <Settings className="w-5 h-5" />
                Configuración
            </a>
        </nav>

        <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 mb-4 px-2">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                    {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
            </div>
            <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100" onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
            </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center mb-6">
            <div className="font-bold text-lg">PortalConvocatorias</div>
            <Button variant="ghost" onClick={onLogout}><LogOut className="w-5 h-5" /></Button>
        </div>

        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Convocatorias Disponibles</h1>
                <p className="text-slate-500">Explora y aplica a las mejores oportunidades laborales.</p>
            </div>
            
            <div className="flex items-center gap-3">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Buscar vacantes..." 
                        className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none w-64 text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline" className="hidden md:flex">
                    <Filter className="w-4 h-4 mr-2" /> Filtros
                </Button>
            </div>
        </div>

        {/* Filters Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-200 pb-1">
            {['all', 'open', 'closed'].map((filter) => (
                <button
                    key={filter}
                    onClick={() => setActiveFilter(filter as any)}
                    className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                        activeFilter === filter 
                        ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50/50' 
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                >
                    {filter === 'all' ? 'Todas' : filter === 'open' ? 'Abiertas' : 'Cerradas'}
                </button>
            ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((item) => (
                <div 
                    key={item.id} 
                    className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col group cursor-pointer"
                    onClick={() => setSelectedConvocatoria(item)}
                >
                    <div className="p-5 flex-1">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                item.status === 'open' ? 'bg-green-50 text-green-700 border-green-100' :
                                item.status === 'reviewing' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                'bg-slate-100 text-slate-600 border-slate-200'
                            }`}>
                                {item.status === 'open' ? 'Abierta' : item.status === 'reviewing' ? 'En Revisión' : 'Cerrada'}
                            </span>
                        </div>
                        
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors mb-1">{item.title}</h3>
                        <p className="text-slate-500 text-sm font-medium mb-4">{item.organization}</p>
                        
                        <p className="text-slate-600 text-sm line-clamp-3 mb-4">{item.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                            {item.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="text-xs px-2 py-1 bg-slate-50 text-slate-600 rounded border border-slate-100">{tag}</span>
                            ))}
                        </div>
                    </div>
                    
                    <div className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl flex justify-between items-center text-sm text-slate-500">
                        <span>{item.location}</span>
                        <span className="font-medium text-slate-700">{item.salary || 'Confidencial'}</span>
                    </div>
                </div>
            ))}
            
            {filtered.length === 0 && (
                <div className="col-span-full py-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                        <Search className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No se encontraron resultados</h3>
                    <p className="text-slate-500 mt-1">Intenta ajustar tu búsqueda o los filtros.</p>
                </div>
            )}
        </div>
      </main>

      <ConvocatoriaModal 
        item={selectedConvocatoria} 
        isOpen={!!selectedConvocatoria} 
        onClose={() => setSelectedConvocatoria(null)}
        currentUser={user}
      />
    </div>
  );
};