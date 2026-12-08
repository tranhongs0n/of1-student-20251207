import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import StudentFormPage from './pages/StudentFormPage';
import StudentListPage from './pages/StudentListPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/students" replace />} />
        <Route path="/students" element={<StudentListPage />} />
        <Route path="/students/new" element={<StudentFormPage />} />
        <Route path="/students/:id/edit" element={<StudentFormPage />} />
        <Route path="*" element={<p>Không tìm thấy trang.</p>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
