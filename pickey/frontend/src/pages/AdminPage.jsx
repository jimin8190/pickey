import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header/Header';
import './AdminPage.css';

function AdminPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/login');
      return;
    }
    fetch('/api/info')
      .then((r) => r.json())
      .then(setArticles)
      .catch(() => {});
  }, [user, navigate]);

  return (
    <>
      <Header />
      <div className="admin-page">
        <div className="admin-header">
          <h2>관리자 페이지</h2>
          <div className="admin-header-right">
            <span className="admin-user">{user?.name}</span>
            <button className="admin-logout" onClick={() => { logout(); navigate('/'); }}>로그아웃</button>
          </div>
        </div>

        <section className="admin-section">
          <div className="admin-section-header">
            <h3>How to Pick 게시글</h3>
            <Link to="/admin/info/write" className="admin-write-btn">+ 새 글 작성</Link>
          </div>
          {articles.length === 0 ? (
            <p className="admin-empty">게시글이 없습니다.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>제목</th>
                  <th>부제목</th>
                  <th>스위치 종류</th>
                  <th>작성일</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a) => (
                  <tr key={a.id}>
                    <td>{a.title}</td>
                    <td>{a.subtitle || '-'}</td>
                    <td>{a.switchType || '-'}</td>
                    <td>{new Date(a.createdAt).toLocaleDateString('ko-KR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </>
  );
}

export default AdminPage;
