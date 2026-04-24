import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <h1 className="not-found-title">404</h1>
      <p className="not-found-text">Страница не найдена ☁️</p>
      <Link to="/index" className="not-found-link">
        Вернуться на главную
      </Link>
    </div>
  );
};

export default NotFound;