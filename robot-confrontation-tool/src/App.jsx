import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import MapManagePage from './pages/MapManagePage';
import TaskManagePage from './pages/TaskManagePage';
import ConfrontationPage from './pages/ConfrontationPage';
import RouteSettingPage from './pages/RouteSettingPage';
import AudioManagePage from './pages/AudioManagePage';
import MonitorPage from './pages/MonitorPage';
import ReportPage from './pages/ReportPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="map" element={<MapManagePage />} />
          <Route path="task" element={<TaskManagePage />} />
          <Route path="confrontation" element={<ConfrontationPage />} />
          <Route path="route" element={<RouteSettingPage />} />
          <Route path="audio" element={<AudioManagePage />} />
          <Route path="monitor" element={<MonitorPage />} />
          <Route path="report" element={<ReportPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
