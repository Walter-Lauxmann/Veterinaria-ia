import React from 'react';
import { UserIcon, PetIcon } from './Icons';

interface DashboardProps {
  onNavigate: (view: 'clients' | 'pets') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Panel Principal</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DashboardCard
          title="Gestión de Clientes"
          description="Registrar, modificar y consultar información de los dueños de mascotas."
          icon={<UserIcon className="w-12 h-12 text-white" />}
          onClick={() => onNavigate('clients')}
          color="from-blue-500 to-blue-600"
        />
        <DashboardCard
          title="Gestión de Mascotas"
          description="Administrar los datos de las mascotas, incluyendo su historial y dueños."
          icon={<PetIcon className="w-12 h-12 text-white" />}
          onClick={() => onNavigate('pets')}
          color="from-green-500 to-green-600"
        />
      </div>
    </div>
  );
};

interface DashboardCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, description, icon, onClick, color }) => (
  <button
    onClick={onClick}
    className={`bg-gradient-to-br ${color} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col items-start text-left`}
  >
    <div className="bg-white/20 p-4 rounded-full mb-4">
      {icon}
    </div>
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="font-light">{description}</p>
  </button>
);

export default Dashboard;
