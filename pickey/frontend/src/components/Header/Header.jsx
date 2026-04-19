import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="header">
      <Link to="/" className="header-logo">PICKEY</Link>
      <nav className="header-nav">
        <Link to="/info">How to Pick</Link>
        <Link to="/search">Keyboard</Link>
        <a href="#keycap">Key Cap</a>
        {user?.isAdmin && <Link to="/admin">관리자</Link>}
        {user ? (
          <button className="header-logout" onClick={() => { logout(); navigate('/'); }}>로그아웃</button>
        ) : (
          <Link to="/login" className="header-login">로그인</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
