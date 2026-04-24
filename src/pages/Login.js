import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const username = e.target.username.value;
    const password = e.target.password.value;

    console.log("Никнейм:", username);
    console.log("Пароль:", password);

    try {
      const response = await fetch(' http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: "include",
        body: JSON.stringify({ username, password })
      });

      console.log("Ответ сервера:", response.status);

      if (response.ok) {
        window.location.href = "/index";
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Ошибка:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <h1>📖 RoleMaster</h1>
      </header>

      <main className="login-container">
        <div className="login-card">
          <h2>✨ Войти в Облака</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Имя Пользователя</label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Введите никнейм"
                required
              />
            </div>

            <div className="input-group">
              <label>Пароль</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Введите пароль"
                required
              />
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Входим...' : '☁️ Войти ☁️'}
            </button>
          </form>

          <div className="error">
            <h3 style={{ display: error ? 'block' : 'none' }}>
              Неудачный вход!
            </h3>
          </div>

          <div className="links">
            <a href="/in-development" className="forgot-link">Забыли Пароль?</a>
            <Link to="/register" className="register-link">Создать Аккаунт</Link>
          </div>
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
            <a href="https://github.com/alowe17" target="_blank" rel="noopener noreferrer">
              GitHub: Alowe17
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Login;