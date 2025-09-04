import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface ChildComponentProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onDeleteUser: (id: number) => void;
  onUpdateUser: (id: number, updatedUser: Omit<User, 'id'>) => void;
}

const ChildComponent = ({ users, onAddUser, onDeleteUser, onUpdateUser }: ChildComponentProps) => {
  const [newUser, setNewUser] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editUser, setEditUser] = useState({ name: '', email: '' });

  const handleAddUser = () => {
    if (newUser.name.trim() && newUser.email.trim()) {
      onAddUser(newUser);
      setNewUser({ name: '', email: '' });
    }
  };

  const startEdit = (user: User) => {
    setEditingId(user.id);
    setEditUser({ name: user.name, email: user.email });
  };

  const saveEdit = () => {
    if (editingId && editUser.name.trim() && editUser.email.trim()) {
      onUpdateUser(editingId, editUser);
      setEditingId(null);
      setEditUser({ name: '', email: '' });
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditUser({ name: '', email: '' });
  };

  return (
    <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-green-900 mb-4">User Management (Child Component)</h3>
      
      <div className="mb-6">
        <h4 className="font-medium text-green-800 mb-3">Add New User</h4>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
            className="flex-1 min-w-48 px-3 py-2 border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
            className="flex-1 min-w-48 px-3 py-2 border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
          />
          <button 
            onClick={handleAddUser} 
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-medium"
          >
            Add User
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-green-800">Users List</h4>
        {users.length === 0 ? (
          <p className="text-green-700 italic text-center py-4">No users added yet.</p>
        ) : (
          users.map(user => (
            <div key={user.id} className="bg-white border border-green-200 rounded-md p-4">
              {editingId === user.id ? (
                <div className="flex flex-wrap gap-2 items-center">
                  <input
                    type="text"
                    value={editUser.name}
                    onChange={(e) => setEditUser(prev => ({ ...prev, name: e.target.value }))}
                    className="flex-1 min-w-32 px-2 py-1 border border-green-300 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none"
                  />
                  <input
                    type="email"
                    value={editUser.email}
                    onChange={(e) => setEditUser(prev => ({ ...prev, email: e.target.value }))}
                    className="flex-1 min-w-40 px-2 py-1 border border-green-300 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none"
                  />
                  <button 
                    onClick={saveEdit} 
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                  >
                    Save
                  </button>
                  <button 
                    onClick={cancelEdit} 
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex justify-between items-center flex-wrap gap-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{user.name}</span>
                    <span className="text-sm text-gray-600">{user.email}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => startEdit(user)} 
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDeleteUser(user.id)} 
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const ParentChild = () => {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ]);
  const [nextId, setNextId] = useState(3);

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: nextId
    };
    setUsers(prev => [...prev, newUser]);
    setNextId(prev => prev + 1);
  };

  const deleteUser = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const updateUser = (id: number, updatedData: Omit<User, 'id'>) => {
    setUsers(prev => 
      prev.map(user => 
        user.id === id ? { ...user, ...updatedData } : user
      )
    );
  };

  const clearAllUsers = () => {
    setUsers([]);
  };

  const addSampleUsers = () => {
    const sampleUsers = [
      { name: 'Alice Johnson', email: 'alice@example.com' },
      { name: 'Bob Wilson', email: 'bob@example.com' },
      { name: 'Carol Brown', email: 'carol@example.com' }
    ];
    
    sampleUsers.forEach(user => addUser(user));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Parent-Child Communication</h1>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-4">Parent Component</h2>
              <div className="mb-4">
                <p className="text-blue-800 mb-3">
                  This parent component manages the users state and passes data down to the child component via props.
                </p>
                <div className="bg-white border border-blue-200 rounded-md p-3">
                  <p className="text-blue-900">
                    <span className="font-medium">Total Users:</span> <span className="font-bold">{users.length}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={addSampleUsers} 
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                  Add Sample Users
                </button>
                <button 
                  onClick={clearAllUsers} 
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={users.length === 0}
                >
                  Clear All Users
                </button>
              </div>
            </div>

            <ChildComponent 
              users={users}
              onAddUser={addUser}
              onDeleteUser={deleteUser}
              onUpdateUser={updateUser}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentChild;
