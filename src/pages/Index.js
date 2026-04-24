import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Index.css';

const Index = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(true);

  const refreshAccessToken = async () => {
    const response = await fetch("/api/auth/refresh", {
      method: 'POST',
      credentials: 'include'
    });
    return response.ok;
  };

  const loadData = async () => {
    const response = await fetch('/api/chapter-list', {
      method: 'GET',
      credentials: 'include'
    });

    if (response.status === 401) {
      const refreshed = await refreshAccessToken();
      
      if (refreshed) {
        return loadData();
      } else {
        navigate('/login');
        return;
      }
    }

    if (response.ok) {
      const data = await response.json();
      console.log('Глава данные:', data);
    } else {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        const data = await response.json();
        console.error('Ошибка загрузки глав:', data);
      } else {
        console.error('Ошибка загрузки глав:', response.status, response.statusText);
      }
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: "include"
    });

    if (response.ok) {
      navigate('/login');
    } else {
      alert('Увы, что-то пошло не так и не получилось сохранить данные о выходе из аккаунта. Обратитесь в поддержку проекта!');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <header className="main-header">
        <h1 className="main-title">☁️ RoleMaster</h1>

        <nav className="header-nav">
          <NavLink to="/index">
            {({ isActive }) => (
              <button className={`nav-button active`} type="button">
                Главная
              </button>
            )}
          </NavLink>

          <NavLink to="/profile">
            {({ isActive }) => (
              <button className={`nav-button`} type="button">
                Профиль
              </button>
            )}
          </NavLink>

          <NavLink to="/story">
            {({ isActive }) => (
              <button className={`nav-button`} type="button">
                Сюжет
              </button>
            )}
          </NavLink>

          <NavLink to="/support">
            {({ isActive }) => (
              <button className={`nav-button`} type="button">
                Поддержка
              </button>
            )}
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin">
              {({ isActive }) => (
                <button className={`nav-button admin-button`} type="button">
                  Админ панель
                </button>
              )}
            </NavLink>
          )}
        </nav>

        <form onSubmit={handleLogout}>
          <button type="submit" className="nav-button logout-button">
            Выйти из аккаунта
          </button>
        </form>
      </header>

      <main className="main-content-container">
        <h2 className="section-title">🌟 Путеводители в облаках</h2>
        <div className="cards-container">
          
          <div className="info-card guide-card">
            <h3>Паймин: Звездочка</h3>
            <img src="/images/966994cc836ddd0fbab67fec1597e4db_6535077407551811130.jpg" className="card-image image-guide" alt="Паймин" />
            <div className="card-info">
              <p className="card-text">
                Я — <strong>Паймин</strong>, твоя путеводная звездочка! Выбирая роль 'Клиент', я помогу тебе раскрыть все тайны этого мира. Я дружелюбна, эмпатична и всегда готова поддержать. Ах да, не забудь забрать сырники, пока я несу вахту!
              </p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card guide-card">
            <h3>Фуфишмерт Злодей</h3>
            <img src="/images/wiki-fines-i-ferb-13.jpg" className="card-image image-guide" alt="Фуфишмерт" />
            <div className="card-info">
              <p className="card-text">Я — <strong>Фуфишмерт</strong>, архитектор теней. Выбери роль 'Мошенник' и присоединяйся к моему 'Зловещему Инкорпорейтед'. Тебе предстоит не просто помогать мне, но и освоить искусство обмана. Но помни: <strong>тени повсюду, и Утконос не дремлет</strong>.</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card guide-card">
            <h3>Жибер: Начальник Бюро</h3>
            <img src="/images/d9e184ds-480.jpg" className="card-image image-guide" alt="Жибер" />
            <div className="card-info">
              <p className="card-text">Я буду твоим начальником при выборе игровой роли 'Сотрудник'. Здесь важна дисциплина: тебе предстоит выполнять мои поручения и задачи в различных локациях.</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card guide-card guide-development">
            <h3>Неизвестный</h3>
            <img src="/images/avatar-is-hooded-indicated-by-question-mark-anonymous-unauthorized-user-isolated-vector_619989-1333.avif" className="card-image image-guide guide-in-development" alt="Неизвестный" />
            <div className="card-info">
              <p className="card-text">Гид находится на этапе разработки.<br />
                Следите за обновлениями проекта на GitHub</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>
        </div>

        <h2 className="section-title">🌌 Порталы в мир Новеллы</h2>
        <div className="cards-container">
          <div className="info-card location-card">
            <h3>Кафе Мечтателей</h3>
            <img src="/images/angariya.jpg" className="card-image image-location" alt="Кафе" />
            <div className="card-info">
              <p className="card-text">Здесь начинается сюжет. В 'Кафе Мечтателей' ты можешь стать героем дня, выполняя поручения, или же попробовать на вкус запретный плод — бесплатный заказ.</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card location-card">
            <h3>Склад wb: Перекресток Судьбы</h3>
            <img src="/images/wb-guide-02.jpg" className="card-image image-location" alt="Склад" />
            <div className="card-info">
              <p className="card-text">Хранилище тайн и заказов. В зависимости от твоей роли, ты либо обеспечиваешь порядок, либо ищешь, что можно "случайно" не найти. Мир WB ждет своего героя или злодея.</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card location-card">
            <h3>Зоопарк: Дикие Секреты</h3>
            <img src="/images/images.jpg" className="card-image image-location" alt="Зоопарк" />
            <div className="card-info">
              <p className="card-text">Среди диких зверей и любопытных посетителей скрываются задания, которые проверят твою смекалку и преданность выбранному пути. Будь осторожен, здесь даже животные могут быть не теми, кем кажутся.</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card location-card location-development">
            <h3>Неизвестный Горизонт I</h3>
            <img src="/images/1363011.svg" className="card-image image-location" alt="Горизонт I" />
            <div className="card-info">
              <p className="card-text">Локация находится в разработке. <br />
                Следите за обновлениями проекта на GitHub</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
          </div>

          <div className="info-card location-card location-development">
            <h3>Неизвестный Горизонт II</h3>
            <img src="/images/1363011.svg" className="card-image image-location" alt="Горизонт II" />
            <div className="card-info">
              <p className="card-text">Локация находится в разработке. <br />
                Следите за обновлениями проекта на GitHub</p>
              <Link to="/profile" className="card-profile-link">
                👤 Мой профиль
              </Link>
            </div>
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
            <a href="https://github.com/alowe17" target="_blank" rel="noopener noreferrer">GitHub: Alowe17</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Index;