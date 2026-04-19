import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HotKeyword.css';

const keywords = [
  { id: 'clicky', label: '기계식 키보드' },
  { id: 'tactile', label: '택타일 스위치' },
  { id: 'linear', label: '리니어 스위치' },
];

function HotKeyword() {
  const [active, setActive] = useState('clicky');
  const navigate = useNavigate();

  const handleClick = (keyword) => {
    setActive(keyword.id);
    navigate(`/search?switchType=${keyword.id}`);
  };

  return (
    <section className="hot-keywords">
      <h2>Hot Keyword</h2>
      <p>지금 가장 인기 있는 건 뭘까?</p>
      <div className="keyword-tabs">
        {keywords.map((kw) => (
          <button
            key={kw.id}
            className={`tab${active === kw.id ? ' active' : ''}`}
            onClick={() => handleClick(kw)}
          >
            {kw.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default HotKeyword;
