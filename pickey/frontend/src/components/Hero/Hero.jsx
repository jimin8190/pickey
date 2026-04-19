import { useNavigate } from 'react-router-dom';
import './Hero.css';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <span className="hero-logo">⌨️</span>
      <h1>원하는 키보드를 찾아보세요!</h1>
      <div className="search-container">
        <input type="text" placeholder="키보드 이름, 브랜드 검색..." readOnly onClick={() => navigate('/search')} />
        <span className="search-icon">🔍</span>
      </div>
      <div className="hashtags">
        #기계식 키보드 &nbsp; #청축 &nbsp; #핫스왑키보드
        <span className="detail-search" onClick={() => navigate('/search')}>상세검색으로 이동</span>
      </div>
    </section>
  );
}

export default Hero;
