import { Routes, Route } from 'react-router';
import LandingPage from './pages/LandingPage';
import MapaVerde from './pages/MapaVerde';
import NoticiasChat from './pages/NoticiasChat';
import ZonaNinos from './pages/ZonaNinos';
import Donaciones from './pages/Donaciones';
import Login from './pages/Login';
import QuienesSomos from './pages/QuienesSomos';
import Terminos from './pages/Terminos';
import Condiciones from './pages/Condiciones';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/mapa" element={<MapaVerde />} />
      <Route path="/dashboard" element={<MapaVerde />} />
      <Route path="/noticias" element={<NoticiasChat />} />
      <Route path="/zona-ninos" element={<ZonaNinos />} />
      <Route path="/donaciones" element={<Donaciones />} />
      <Route path="/login" element={<Login />} />
      <Route path="/quienes-somos" element={<QuienesSomos />} />
      <Route path="/terminos" element={<Terminos />} />
      <Route path="/condiciones" element={<Condiciones />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}