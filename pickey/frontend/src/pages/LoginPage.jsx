import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

// .env.local 파일에서 Google OAuth Client ID를 불러옴
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const btnRef = useRef(null);

  // 네이버 로그인 완료 후 백엔드가 쿼리파라미터로 세션 정보를 전달해줌
  // 예: /login?sessionToken=abc&name=홍길동&role=CUSTOMER&isAdmin=false
  useEffect(() => {
    const sessionToken = searchParams.get('sessionToken');
    const error = searchParams.get('error');

    if (error === 'naver_login_failed') {
      alert('네이버 로그인에 실패했습니다. 다시 시도해주세요.');
      return;
    }

    if (sessionToken) {
      // URL에서 꺼낸 정보로 로그인 처리 (localStorage에 저장 + 전역 상태 갱신)
      const userData = {
        sessionToken,
        name:    searchParams.get('name')    || '',
        role:    searchParams.get('role')    || 'CUSTOMER',
        picture: searchParams.get('picture') || '',
        isAdmin: searchParams.get('isAdmin') === 'true',
      };
      login(userData);
      navigate(userData.isAdmin ? '/admin' : '/');
    }
  }, []); // 마운트될 때 한 번만 실행

  useEffect(() => {
    if (user) {
      navigate(user.isAdmin ? '/admin' : '/');
      return;
    }

    if (!window.google) return;

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleCredentialResponse,
    });

    btnRef.current.innerHTML = ''; 
    window.google.accounts.id.renderButton(btnRef.current, {
      theme: 'outline',
      size: 'small',
      shape: 'circle',
      type: 'icon'
    });
  }, [user]);

  // 네이버 로그인 버튼 클릭했을 때 실행되는 함수
  const handleNaverLogin = () => {
    // .env.local 파일에서 Naver API Client ID를 불러옴
    const clientId = process.env.REACT_APP_NAVER_CLIENT_ID;
    const redirectURI = encodeURIComponent('http://localhost:8080/api/auth/naver/callback');
    const state = Math.random().toString(36).substring(2); // 보안용 랜덤값
    sessionStorage.setItem('naver_state', state); // 나중에 검증용으로 저장

    // 네이버 로그인 페이지 주소 조립
    const apiURL = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectURI}&state=${state}`;

    window.location.href = apiURL; // 네이버 로그인 페이지로 이동
  };

  const handleCredentialResponse = async (response) => {
    const idToken = response.credential;
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    });

    if (!res.ok) {
      alert('로그인에 실패했습니다.');
      return;
    }

    const data = await res.json();
    login(data);
    navigate(data.isAdmin ? '/admin' : '/');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">PICKEY</h1>
        <p className="login-sub">관리자 로그인</p>
        <div ref={btnRef} className="login-btn-wrap" />
        <button className="naver-login-btn" onClick={handleNaverLogin}>
          네이버 로그인
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
