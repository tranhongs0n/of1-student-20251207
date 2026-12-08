import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import StudentList from '../components/StudentList';
import * as studentService from '../services/studentService';
import type { Student } from '../types/student';

function StudentListPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busyId, setBusyId] = useState<number | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const flash = (location.state as { flash?: string } | null)?.flash;
    if (flash) {
      setSuccess(flash);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);
    setError('');
    try {
      setStudents(await studentService.getStudents());
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(student: Student) {
    if (!window.confirm(`Xóa sinh viên ${student.fullName} (${student.studentCode})?`)) {
      return;
    }
    setSuccess('');
    setError('');
    setBusyId(student.id);
    try {
      await studentService.deleteStudent(student.id);
      setStudents((prev) => prev.filter((s) => s.id !== student.id));
      setSuccess(`Đã xóa sinh viên ${student.fullName}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <h1>Danh sách sinh viên</h1>
      <Link to="/students/new">+ Thêm sinh viên</Link>

      {success && (
        <p>
          {success} <button type="button" onClick={() => setSuccess('')}>Đóng</button>
        </p>
      )}
      {error && (
        <p>
          {error} <button onClick={loadStudents}>Thử lại</button>
        </p>
      )}

      {!(error && students.length === 0) && (
        <StudentList
          students={students}
          loading={loading}
          busyId={busyId}
          onEdit={(id) => navigate(`/students/${id}/edit`)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}

export default StudentListPage;