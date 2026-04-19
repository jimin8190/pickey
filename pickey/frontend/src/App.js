import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainPage from './pages/MainPage';
import SearchPage from './pages/SearchPage';
import InfoPage from './pages/InfoPage';
import InfoDetailPage from './pages/InfoDetailPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import InfoWritePage from './pages/InfoWritePage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/info/:id" element={<InfoDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/info/write" element={<InfoWritePage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
