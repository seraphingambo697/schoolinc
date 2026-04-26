import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout/MainLayout';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentPage from './pages/StudentPage';
import StudentGradesPage from './pages/StudentGradesPage';
import ProfessorDashboard from './pages/ProfessorDashboard';
import ProfessorCoursesPage from './pages/ProfessorCoursesPage';
import ProfessorGradesPage from './pages/ProfessorGradesPage';

function App() {
  return (
    <Routes>
      {/* Routes publiques avec layout simplifié */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Routes protégées avec layout principal (header, sidebar) */}
      <Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>
        <Route index element={<Navigate to="/login" />} />
        {/* Étudiant */}
        <Route path="/student" element={<PrivateRoute role="STUDENT"><StudentPage /></PrivateRoute>} />
        <Route path="/student/grades" element={<PrivateRoute role="STUDENT"><StudentGradesPage /></PrivateRoute>} />
        {/* Professeur */}
        <Route path="/professor" element={<PrivateRoute role="PROFESSOR"><ProfessorDashboard /></PrivateRoute>} />
        <Route path="/professor/courses" element={<PrivateRoute role="PROFESSOR"><ProfessorCoursesPage /></PrivateRoute>} />
        <Route path="/professor/grades" element={<PrivateRoute role="PROFESSOR"><ProfessorGradesPage /></PrivateRoute>} />
        {/* Redirection par défaut si route inconnue */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Route>
    </Routes>
  );
}

export default App;