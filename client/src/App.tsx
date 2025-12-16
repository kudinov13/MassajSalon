import React from 'react';
import {
  Route,
  Routes
} from 'react-router-dom';
import './App.css';
import Home from "./views/Home";
import Layout from "./views/Layout";
import LoginView from "./views/LoginView";
import RegistrationView from "./views/RegistrationView";
import DiagnosticsView from "./views/DiagnosticsView";
import CoursesView from "./views/CoursesView";
import NailsDiagnostic from "./views/diagnostics/NailsDiagnostic";
import PostureDiagnostic from "./views/diagnostics/PostureDiagnostic";
import SelfMassageView from "./views/SelfMassageView";
import KinezioView from "./views/KinezioView";
import TibetanBowlsView from "./views/TibetanBowlsView";
import PsychologyView from "./views/PsychologyView";
import ShopView from "./views/ShopView";
import ScheduleView from "./views/ScheduleView";
import AnalyticsView from "./views/AnalyticsView";
import AdminView from './views/AdminView';

// Заглушки для остальных диагностик
const TongueDiagnostic = () => <div>Диагностика языка - в разработке</div>;
const EyesDiagnostic = () => <div>Диагностика глаз - в разработке</div>;
const SkinDiagnostic = () => <div>Диагностика кожи - в разработке</div>;

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<Home />} />
        <Route path='/login' element={<LoginView/>} />
        <Route path='/registration' element={<RegistrationView/>} />
        <Route path='/courses' element={<CoursesView/>} />
        <Route path="/admin" element={<AdminView />} />
        
        {/* Диагностика */}
        <Route path='/diagnostics' element={<DiagnosticsView/>}>
          <Route index element={<div>Выберите вид диагностики</div>} />
          <Route path='nails' element={<NailsDiagnostic/>} />
          <Route path='tongue' element={<TongueDiagnostic/>} />
          <Route path='eyes' element={<EyesDiagnostic/>} />
          <Route path='skin' element={<SkinDiagnostic/>} />
          <Route path='posture' element={<PostureDiagnostic/>} />
        </Route>
        
        {/* Основные разделы */}
        <Route path='/analytics' element={<AnalyticsView/>} />
        <Route path='/self-massage' element={<SelfMassageView/>} />
        <Route path='/kinezio' element={<KinezioView/>} />
        <Route path='/tibetan-bowls' element={<TibetanBowlsView/>} />
        <Route path='/psychology' element={<PsychologyView/>} />
        <Route path='/schedule' element={<ScheduleView/>} />
        <Route path='/shop' element={<ShopView/>} />
      </Route>
    </Routes>
  );
}

export default App;