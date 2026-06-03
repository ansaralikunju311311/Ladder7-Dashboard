import React, { useState } from 'react';
import useUsers from '../hooks/useUsers';
import Modal from '../components/Modal';
import { toast } from 'react-toastify';
import { 
  Search, 
  UserPlus, 
  Edit2, 
  Trash2, 
  Loader2, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Mail, 
  Globe, 
  Phone as PhoneIcon, 
  Briefcase, 
  ChevronDown, 
  ChevronUp, 
  X,
  AlertTriangle
} from 'lucide-react';

const UserManagement = () => {
  const {
    users,
    pagination,
    loading,
    error,
    filters,
    updateFilters,
    createUser,
    updateUser,
    deleteUser,
  } = useUsers();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    company: '',
    role: 'User',
    status: 'ACTIVE',
  });
  const [formErrors, setFormErrors] = useState({});

  const handleOpenAddModal = () => {
    setSelectedUser(null);
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
      company: '',
      role: 'User',
      status: 'ACTIVE',
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone || '',
      website: user.website || '',
      company: user.company || '',
      role: user.role,
      status: user.status,
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenDeleteModal = (user) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.username.trim()) errors.username = 'Username is required';
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else {
      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
      if (!emailRegex.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
      }
    }
    
    if (!formData.role) errors.role = 'Role is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormLoading(true);
    let result;
    if (selectedUser) {
      result = await updateUser(selectedUser._id, formData);
    } else {
      result = await createUser(formData);
    }
    setFormLoading(false);

    if (result.success) {
      toast.success(
        selectedUser ? 'User updated successfully!' : 'User created successfully!'
      );
      setIsFormModalOpen(false);
    } else {
      toast.error(result.error || 'Something went wrong');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;
    setFormLoading(true);
    const result = await deleteUser(selectedUser._id);
    setFormLoading(false);

    if (result.success) {
      toast.success('User deleted successfully!');
      setIsDeleteModalOpen(false);
    } else {
      toast.error(result.error || 'Failed to delete user');
    }
  };

  const handleSort = (field) => {
    const isAsc = filters.sortBy === field && filters.order === 'asc';
    updateFilters({
      sortBy: field,
      order: isAsc ? 'desc' : 'asc',
    });
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return null;
    return filters.order === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  return (
    <div className="p-8 space-y-6 flex-1 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-4 rounded-2xl">
        <div className="relative w-full md:max-w-xs">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search users by name..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors text-sm"
          />
          {filters.search && (
            <button 
              onClick={() => updateFilters({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={filters.status}
            onChange={(e) => updateFilters({ status: e.target.value })}
            className="flex-1 md:flex-none py-2 px-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
          >
            <option value="">All Statuses</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>

          <button
            onClick={handleOpenAddModal}
            className="flex items-center justify-center gap-2 py-2 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-primary-500/10 hover:shadow-primary-500/20 transition-all active:scale-[0.98]"
          >
            <UserPlus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      {error ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-12 text-center">
          <div className="text-red-500 max-w-md mx-auto">
            <h3 className="font-bold text-lg mb-2">Error Fetching Users</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{error}</p>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden transition-colors duration-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left min-w-[1000px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th 
                    onClick={() => handleSort('name')}
                    className="p-4 pl-6 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/50 select-none transition-colors w-1/5"
                  >
                    <div className="flex items-center gap-1.5">
                      Name
                      <SortIcon field="name" />
                    </div>
                  </th>
                  <th className="p-4 w-1/8">Username</th>
                  <th className="p-4 w-1/6">Email</th>
                  <th className="p-4 w-1/8">Phone</th>
                  <th className="p-4 w-1/8">Website</th>
                  <th 
                    onClick={() => handleSort('company')}
                    className="p-4 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/50 select-none transition-colors w-1/8"
                  >
                    <div className="flex items-center gap-1.5">
                      Company
                      <SortIcon field="company" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('role')}
                    className="p-4 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/50 select-none transition-colors w-1/12"
                  >
                    <div className="flex items-center gap-1.5">
                      Role
                      <SortIcon field="role" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('status')}
                    className="p-4 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-800/50 select-none transition-colors w-1/12"
                  >
                    <div className="flex items-center gap-1.5">
                      Status
                      <SortIcon field="status" />
                    </div>
                  </th>
                  <th className="p-4 pr-6 text-right w-1/12">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-sm text-slate-700 dark:text-slate-300">
                {loading ? (
                  <tr>
                    <td colSpan="9" className="p-16 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
                        <span className="font-medium text-slate-500">Loading users database...</span>
                      </div>
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="p-16 text-center text-slate-500 dark:text-slate-400">
                      No users found. Try adjusting your search query or add a new user!
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr 
                      key={user._id}
                      className="hover:bg-slate-50/55 dark:hover:bg-slate-800/20 transition-colors"
                    >
                      <td className="p-4 pl-6 font-semibold text-slate-900 dark:text-white">{user.name}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-350">{user.username}</td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 text-xs truncate max-w-[150px]" title={user.email}>
                        {user.email}
                      </td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 text-xs">{user.phone || '—'}</td>
                      <td className="p-4 text-xs text-primary-600 dark:text-primary-400 hover:underline">
                        {user.website ? (
                          <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                            {user.website}
                          </a>
                        ) : '—'}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-350 font-medium truncate max-w-[120px]" title={user.company}>
                        {user.company || '—'}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          user.role === 'Admin' 
                            ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400' 
                            : user.role === 'Manager'
                            ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800/70 dark:text-slate-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          user.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            user.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}></span>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditModal(user)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            title="Edit user"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenDeleteModal(user)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                            title="Delete user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {!loading && pagination.pages > 1 && (
            <div className="flex justify-between items-center p-4 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
              <span>
                Showing page <strong className="text-slate-800 dark:text-white">{pagination.page}</strong> of{' '}
                <strong className="text-slate-800 dark:text-white">{pagination.pages}</strong> ({pagination.total} users)
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => updateFilters({ page: filters.page - 1 })}
                  disabled={filters.page === 1}
                  className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-350 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => updateFilters({ page: filters.page + 1 })}
                  disabled={filters.page === pagination.pages}
                  className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-350 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={selectedUser ? 'Edit User Details' : 'Create New User'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Leanne Graham"
                className={`w-full pl-10 pr-4 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 transition-colors ${
                  formErrors.name 
                    ? 'border-red-500 focus:ring-red-500/20' 
                    : 'border-slate-200 dark:border-slate-800 focus:ring-primary-500/20 focus:border-primary-500'
                }`}
              />
            </div>
            {formErrors.name && <span className="text-xs text-red-500 mt-1 block">{formErrors.name}</span>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Bret"
                className={`w-full pl-10 pr-4 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 transition-colors ${
                  formErrors.username 
                    ? 'border-red-500 focus:ring-red-500/20' 
                    : 'border-slate-200 dark:border-slate-800 focus:ring-primary-500/20 focus:border-primary-500'
                }`}
              />
            </div>
            {formErrors.username && <span className="text-xs text-red-500 mt-1 block">{formErrors.username}</span>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Sincere@april.biz"
                className={`w-full pl-10 pr-4 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 transition-colors ${
                  formErrors.email 
                    ? 'border-red-500 focus:ring-red-500/20' 
                    : 'border-slate-200 dark:border-slate-800 focus:ring-primary-500/20 focus:border-primary-500'
                }`}
              />
            </div>
            {formErrors.email && <span className="text-xs text-red-500 mt-1 block">{formErrors.email}</span>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Phone Number
            </label>
            <div className="relative">
              <PhoneIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="1-770-736-8031 x56442"
                className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Website
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="hildegard.org"
                className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Company Name
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Romaguera-Crona"
                className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                System Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full py-2 px-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              >
                <option value="User">User</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Account Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full py-2 px-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsFormModalOpen(false)}
              className="py-2 px-4 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formLoading}
              className="flex items-center justify-center gap-2 py-2 px-4 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              {formLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {selectedUser ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-4 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 p-4 rounded-2xl border border-amber-100 dark:border-amber-900/50">
            <AlertTriangle className="w-6 h-6 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-sm leading-none mb-1 text-slate-900 dark:text-white">Warning</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                You are about to permanently delete the user account for{' '}
                <strong className="text-slate-800 dark:text-white">{selectedUser?.name}</strong> (
                {selectedUser?.email}). This action cannot be undone.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(false)}
              className="py-2.5 px-5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              disabled={formLoading}
              className="flex items-center justify-center gap-2 py-2.5 px-5 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              {formLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Yes, Delete User
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UserManagement;
