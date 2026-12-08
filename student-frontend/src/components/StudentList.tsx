import type { Student } from '../types/student';

interface StudentListProps {
  students: Student[];
  loading: boolean;
  busyId: number | null;
  onEdit: (id: number) => void;
  onDelete: (student: Student) => void;
}

function StudentList({ students, loading, busyId, onEdit, onDelete }: StudentListProps) {
  if (loading) {
    return <p>Đang tải danh sách...</p>;
  }

  if (students.length === 0) {
    return <p>Chưa có sinh viên nào. Bấm "Thêm sinh viên" để bắt đầu.</p>;
  }

  return (
    <table border={1} cellPadding={6}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Mã SV</th>
          <th>Họ và tên</th>
          <th>Email</th>
          <th>Ngày sinh</th>
          <th>Lớp</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.studentCode}</td>
            <td>{s.fullName}</td>
            <td>{s.email}</td>
            <td>{s.dateOfBirth ?? ''}</td>
            <td>{s.className}</td>
            <td>
              <button disabled={busyId === s.id} onClick={() => onEdit(s.id)}>
                Sửa
              </button>{' '}
              <button disabled={busyId === s.id} onClick={() => onDelete(s)}>
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;