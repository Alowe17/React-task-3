import { Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  return (
    <div className="container">
      <h1 className="title">Добро пожаловать, игрок!</h1>
      <p className="text">Войдите в аккаунт на сайте <a href='https://role-master.ru/login'>role-master</a>, чтобы увидеть информацию по своему аккаунту</p>
      <Link to="/index" className="link">
        Вернуться на главную
      </Link>
    </div>
  );
};

export default Profile;