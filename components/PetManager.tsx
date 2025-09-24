import React, { useState, useMemo } from 'react';
import { Pet, Client } from '../types';
import Modal from './Modal';
import { PlusIcon, SearchIcon, EditIcon } from './Icons';

interface PetManagerProps {
  pets: Pet[];
  clients: Client[];
  addPet: (pet: Omit<Pet, 'id'>) => void;
  updatePet: (pet: Pet) => void;
}

const PetManager: React.FC<PetManagerProps> = ({ pets, clients, addPet, updatePet }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const getOwnerName = (ownerId: string) => {
    const owner = clients.find(c => c.id === ownerId);
    return owner ? `${owner.name} ${owner.lastName}` : 'Sin dueño';
  };

  const filteredPets = useMemo(() => {
    return pets.filter(pet =>
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getOwnerName(pet.ownerId).toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pets, searchTerm, clients]);

  const openModalForNew = () => {
    setEditingPet(null);
    setIsModalOpen(true);
  };

  const openModalForEdit = (pet: Pet) => {
    setEditingPet(pet);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPet(null);
  };

  const handleSave = (petData: Omit<Pet, 'id'> | Pet) => {
    if ('id' in petData) {
      updatePet(petData);
    } else {
      addPet(petData);
    }
    closeModal();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Mascotas</h1>
        <button onClick={openModalForNew} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition-colors">
          <PlusIcon />
          Nueva Mascota
        </button>
      </div>

      <div className="relative mb-6">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <SearchIcon className="text-gray-400" />
        </span>
        <input
          type="text"
          placeholder="Buscar mascotas..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Especie</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Raza</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Edad</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dueño</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPets.length > 0 ? filteredPets.map(pet => (
                <tr key={pet.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pet.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.species}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.breed}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pet.age}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getOwnerName(pet.ownerId)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => openModalForEdit(pet)} className="text-green-600 hover:text-green-900"><EditIcon /></button>
                  </td>
                </tr>
              )) : (
                 <tr>
                    <td colSpan={6} className="text-center py-10 text-gray-500">No se encontraron mascotas.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingPet ? 'Editar Mascota' : 'Nueva Mascota'}>
        <PetForm pet={editingPet} clients={clients} onSave={handleSave} onCancel={closeModal} />
      </Modal>
    </div>
  );
};


interface PetFormProps {
    pet: Pet | null;
    clients: Client[];
    onSave: (petData: Omit<Pet, 'id'> | Pet) => void;
    onCancel: () => void;
}

const PetForm: React.FC<PetFormProps> = ({ pet, clients, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: pet?.name || '',
        species: pet?.species || '',
        breed: pet?.breed || '',
        age: pet?.age || 0,
        healthProblems: pet?.healthProblems || '',
        ownerId: pet?.ownerId || (clients.length > 0 ? clients[0].id : ''),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'age' ? parseInt(value, 10) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pet) {
            onSave({ ...pet, ...formData });
        } else {
            onSave(formData);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                  <label className="block text-sm font-medium text-gray-700">Especie</label>
                  <input type="text" name="species" value={formData.species} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"/>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Raza</label>
                  <input type="text" name="breed" value={formData.breed} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"/>
              </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Edad</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} required min="0" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"/>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Dueño</label>
                <select name="ownerId" value={formData.ownerId} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500 bg-white">
                   {clients.length === 0 && <option disabled>Primero debe registrar un cliente</option>}
                   {clients.map(client => (
                       <option key={client.id} value={client.id}>{client.name} {client.lastName}</option>
                   ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Problemas de Salud</label>
                <textarea name="healthProblems" value={formData.healthProblems} onChange={handleChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"/>
            </div>
            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">Cancelar</button>
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">Guardar</button>
            </div>
        </form>
    );
};

export default PetManager;
