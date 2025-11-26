import React, { useState } from 'react';
import { User } from '../types';
import { Wallet, ArrowRight, UserPlus, LogIn, Lock, User as UserIcon } from 'lucide-react';

interface AuthFormProps {
  onLogin: (user: User) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fullName: ''
  });
  const [error, setError] = useState('');

  const getUsersSafe = (): User[] => {
    try {
      const stored = localStorage.getItem('smartspend_users');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Lỗi đọc danh sách User:", e);
      return [];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const users = getUsersSafe();

    if (isLoginView) {
      // Logic Đăng nhập
      const user = users.find(u => u.username === formData.username && u.password === formData.password);
      if (user) {
        onLogin(user);
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không chính xác!');
      }
    } else {
      // Logic Đăng ký
      if (!formData.username || !formData.password || !formData.fullName) {
        setError('Vui lòng điền đầy đủ thông tin');
        return;
      }
      
      if (users.some(u => u.username === formData.username)) {
        setError('Tên đăng nhập này đã tồn tại!');
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        username: formData.username,
        password: formData.password,
        fullName: formData.fullName
      };

      users.push(newUser);
      localStorage.setItem('smartspend_users', JSON.stringify(users));
      
      // Auto login sau khi đăng ký
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col md:flex-row animate-fade-in-up">
        
        <div className="w-full p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-4">
              <Wallet size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">SmartSpend</h1>
            <p className="text-gray-500 mt-2">Quản lý tài chính thông minh</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${isLoginView ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => { setIsLoginView(true); setError(''); }}
            >
              Đăng nhập
            </button>
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${!isLoginView ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => { setIsLoginView(false); setError(''); }}
            >
              Đăng ký
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginView && (
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Họ và tên"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
            )}
            
            <div className="relative">
              <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tên đăng nhập"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                placeholder="Mật khẩu"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center font-medium animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              {isLoginView ? (
                <>
                  <LogIn size={20} /> Đăng nhập
                </>
              ) : (
                <>
                  <ArrowRight size={20} /> Tạo tài khoản
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;