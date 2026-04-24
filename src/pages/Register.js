import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    email: '',
    phone: '',
    birthdate: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ text: data.message, type: 'success' });
      } else {
        setMessage({ 
          text: data.message || 'Ошибка при регистрации', 
          type: 'error' 
        });
      }
    } catch (error) {
      setMessage({ text: 'Ошибка соединения с сервером', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <h1>📖 RoleMaster</h1>
      </header>

      <main className="main-container">
        <form onSubmit={handleSubmit} className="register-card">
          <h3>✨ Создать Аккаунт</h3>

          <div className="input-group">
            <label>Имя: </label>
            <input type="text" id="name" placeholder="Введите имя" value={formData.name} onChange={handleInputChange} required />
          </div>

          <div className="input-group">
            <label>Никнейм: </label>
            <input type="text" id="username" placeholder="Введите никнейм" value={formData.username} onChange={handleInputChange} required />
          </div>

          <div className="input-group password-group">
            <label>Пароль: </label>
            <div className="password-field-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Введите пароль"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <button type="button" onClick={togglePasswordVisibility} className="password-toggle-button">
                {showPassword ? 'Скрыть' : 'Показать'}
              </button>
            </div>
          </div>

          <div className="input-group">
            <label>Почта: </label>
            <input type="email" id="email" placeholder="Введите почту" value={formData.email} onChange={handleInputChange} required />
          </div>

          <div className="input-group">
            <label>Телефон: </label>
            <input type="text" id="phone" placeholder="Введите номер телефона" value={formData.phone} onChange={handleInputChange} required />
          </div>

          <div className="input-group">
            <label>Дата рождения: </label>
            <input type="date" id="birthdate" value={formData.birthdate} onChange={handleInputChange} required />
          </div>

          <div className="message-container">
            {message.text && (
              <h4 className={message.type === 'success' ? 'register-successfully' : 'register-error'}>
                {message.text}
              </h4>
            )}
          </div>

          <button type="submit" className="login-button button-register" disabled={loading}>
            {loading ? 'Регистрируем...' : '☁️ Зарегистрироваться ☁️'}
          </button>
        </form>

        <div className="links">
          <Link to="/login">Уже есть аккаунт? Войти</Link>
        </div>
      </main>

      <footer>
        <div className="footer-content">
          <p>Произведено с любовью командой <strong>alowe17</strong>.</p>
          <p>© 2025 RoleMaster. Все права защищены.</p>
          <div className="footer-links">
            <a href="mailto:p.danil51007@gmail.com">Почта</a>
            <span>•</span>
            <span>Telegram: @Danya_JavaCoder</span>
            <span>•</span>
            <a href="https://github.com/alowe17" target="_blank" rel="noopener noreferrer">GitHub: Alowe17</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Register;