import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

const GOOGLE_CLIENT_ID = '419304809732-ktfi6scmqhc2frjt6jmui1t4an6hhm3t.apps.googleusercontent.com';

function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const btnRef = useRef(null);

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

    window.google.accounts.id.renderButton(btnRef.current, {
      theme: 'outline',
      size: 'large',
      text: 'signin_with',
      locale: 'ko',
    });
  }, [user]);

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
      </div>
    </div>
  );
}

export default LoginPage;
