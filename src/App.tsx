import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DayTrackerPage from './pages/DayTrackerPage';
import TaskManagementPage from './pages/TaskManagementPage';
import AnalyticsPage from './pages/AnalyticsPage';
import GestureController from './components/GestureController';

function App() {
  return (
    <Router>
      <GestureController />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/tracker" element={<DayTrackerPage />} />
        <Route path="/manage" element={<TaskManagementPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
