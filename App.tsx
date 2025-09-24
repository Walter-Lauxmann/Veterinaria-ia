import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ClientManager from './components/ClientManager';
import PetManager from './components/PetManager';
import { Client, Pet } from './types';
import { PetIcon, LogoutIcon, ChevronLeftIcon } from './components/Icons';

type View = 'login' | 'dashboard' | 'clients' | 'pets';

const initialClients: Client[] = [
  { id: 'c1', name: 'Ricardo', lastName: 'Gomez', phone: '555-1234', email: 'ricardo@example.com' },
  { id: 'c2', name: 'Ana', lastName: 'Lopez', phone: '555-5678', email: 'ana@example.com' },
];

const initialPets: Pet[] = [
  { id: 'p1', name: 'Firulais', species: 'Perro', breed: 'Mestizo', age: 3, healthProblems: 'Ninguno', ownerId: 'c1' },
  { id: 'p2', name: 'Mishi', species: 'Gato', breed: 'Siames', age: 5, healthProblems: 'Alergia al polen', ownerId: 'c2' },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<View>('login');
  
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [pets, setPets] = useState<Pet[]>(initialPets);

  const handleLogin = (user: string, pass: string): boolean => {
    // Simple mock authentication
    if (user === 'admin' && pass === 'password') {
      setIsAuthenticated(true);
      setCurrentView('dashboard');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('login');
  };

  const navigateTo = (view: 'dashboard' | 'clients' | 'pets') => {
    if (isAuthenticated) {
      setCurrentView(view);
    }
  };
  
  // Client CRUD
  const addClient = (client: Omit<Client, 'id'>) => {
    const newClient = { ...client, id: `c${Date.now()}` };
    setClients(prev => [...prev, newClient]);
  };
  const updateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
  };
  const deleteClient = (id: string) => {
    // Also remove pets associated with this client
    setPets(prev => prev.filter(p => p.ownerId !== id));
    setClients(prev => prev.filter(c => c.id !== id));
  };

  // Pet CRUD
  const addPet = (pet: Omit<Pet, 'id'>) => {
    const newPet = { ...pet, id: `p${Date.now()}` };
    setPets(prev => [...prev, newPet]);
  };
  const updatePet = (updatedPet: Pet) => {
    setPets(prev => prev.map(p => p.id === updatedPet.id ? updatedPet : p));
  };
  
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={navigateTo} />;
      case 'clients':
        return <ClientManager clients={clients} addClient={addClient} updateClient={updateClient} deleteClient={deleteClient} />;
      case 'pets':
        return <PetManager pets={pets} clients={clients} addPet={addPet} updatePet={updatePet} />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
       <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex items-center gap-2 text-blue-600">
                <PetIcon className="h-8 w-8"/>
                <span className="text-xl font-bold text-gray-800">El Dogo Veterinaria</span>
              </div>
              {currentView !== 'dashboard' && (
                <button onClick={() => navigateTo('dashboard')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition-colors ml-4">
                  <ChevronLeftIcon className="w-4 h-4" />
                  Volver al Panel
                </button>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-500 hover:text-red-600 p-2 rounded-md transition-colors"
            >
              <span className="hidden sm:inline">Cerrar Sesión</span>
              <LogoutIcon className="w-5 h-5"/>
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
