import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Chatbots from './pages/Chatbots';
import ChatbotBuilder from './pages/ChatbotBuilder';
import Integrations from './pages/Integrations';
import ExcelTools from './pages/ExcelTools';
import Settings from './pages/Settings';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />

      <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbots" element={<Chatbots />} />
        <Route path="/chatbots/new" element={<ChatbotBuilder />} />
        <Route path="/chatbots/:id" element={<ChatbotBuilder />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/excel" element={<ExcelTools />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

export default App;
