import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <nav>
          <a href="#about">회사소개</a>
          <a href="#store">네이버스토어</a>
          <a href="#benefits">회원혜택</a>
          <a href="#eng">영문몰(Eng)</a>
        </nav>
        <p>
          Copyright 2024 © PICKEY. All rights reserved.<br />
          데이터 출처: 네이버 쇼핑 API
        </p>
      </div>
      <div className="footer-right">
        <p>고객센터</p>
        <h2>pickey@example.com</h2>
        <p>평일 09:00~18:00</p>
        <p>주말, 공휴일 휴무</p>
      </div>
    </footer>
  );
}

export default Footer;
