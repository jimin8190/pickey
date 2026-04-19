import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import './InfoPage.css';

function InfoPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/info')
      .then((r) => r.json())
      .then((data) => { setArticles(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <><Header /><div className="info-loading">불러오는 중...</div></>;

  return (
    <>
      <Header />
      <div className="info-page">
        <h2 className="info-page-title">How to Pick</h2>
        <p className="info-page-sub">키보드 선택이 처음이라면, 여기서 시작하세요.</p>
        {articles.length === 0 ? (
          <p className="info-empty">아직 게시글이 없습니다.</p>
        ) : (
          <div className="info-grid">
            {articles.map((a) => (
              <div
                key={a.id}
                className="info-banner-card"
                style={{ background: a.bannerColor || '#2b7eb3' }}
                onClick={() => navigate(`/info/${a.id}`)}
              >
                <h3 className="info-card-title">{a.title}</h3>
                {a.subtitle && <p className="info-card-sub">{a.subtitle}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default InfoPage;
