import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import ProductCard from '../components/ProductCard/ProductCard';
import './InfoDetailPage.css';

function InfoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/info/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error('not found');
        return r.json();
      })
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => { setLoading(false); navigate('/info'); });
  }, [id, navigate]);

  if (loading) return <><Header /><div className="detail-loading">불러오는 중...</div></>;
  if (!data) return null;

  const { article, relatedProducts } = data;

  return (
    <>
      <Header />
      <div className="detail-hero" style={{ background: article.bannerColor || '#2b7eb3' }}>
        <div className="detail-hero-inner">
          <button className="detail-back" onClick={() => navigate('/info')}>← 목록으로</button>
          <h1 className="detail-hero-title">{article.title}</h1>
          {article.subtitle && <p className="detail-hero-sub">{article.subtitle}</p>}
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-content">
          {article.content.split('\n').map((line, i) => (
            <p key={i}>{line || <br />}</p>
          ))}
        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <section className="detail-related">
            <h3>관련 제품</h3>
            <div className="detail-related-grid">
              {relatedProducts.map((kb) => (
                <a key={kb.id} href={kb.productUrl} target="_blank" rel="noreferrer" className="detail-related-link">
                  <ProductCard keyboard={kb} />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export default InfoDetailPage;
