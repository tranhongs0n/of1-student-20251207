import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import * as studentService from '../services/studentService';
import type { Student, StudentFormData } from '../types/student';

function StudentFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id !== undefined;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    studentService
      .getStudent(Number(id))
      .then((data) => {
        if (!cancelled) setStudent(data);
      })
      .catch((err) => {
        if (!cancelled) setLoadError((err as Error).message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  async function handleSave(data: StudentFormData) {
    setSaving(true);
    try {
      const saved = isEdit
        ? await studentService.updateStudent(Number(id), data)
        : await studentService.createStudent(data);
      navigate('/students', {
        state: {
          flash: isEdit
            ? `Đã cập nhật sinh viên ${saved.fullName}`
            : `Đã thêm sinh viên ${saved.fullName}`,
        },
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Đang tải thông tin sinh viên...</p>;
  }

  if (loadError) {
    return (
      <div>
        <p>{loadError}</p>
        <Link to="/students">Về danh sách</Link>
      </div>
    );
  }

  return (
    <>
      <p>
        <Link to="/students">Danh sách sinh viên</Link> / {isEdit ? 'Sửa sinh viên' : 'Thêm sinh viên'}
      </p>

      <StudentForm
        key={isEdit ? id : 'new'}
        student={student}
        saving={saving}
        onSave={handleSave}
        onCancel={() => navigate('/students')}
      />
    </>
  );
}

export default StudentFormPage;