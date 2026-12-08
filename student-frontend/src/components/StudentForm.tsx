import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ApiError } from '../services/studentService';
import type { FieldErrors, Student, StudentFormData } from '../types/student';
import { EMPTY_FORM } from '../types/student';
import { todayString, validateStudent } from '../utils/validateStudent';

interface StudentFormProps {
  student: Student | null;
  saving: boolean;
  onSave: (data: StudentFormData) => Promise<void>;
  onCancel: () => void;
}

function toFormData(student: Student | null): StudentFormData {
  if (!student) return EMPTY_FORM;
  return {
    studentCode: student.studentCode,
    fullName: student.fullName,
    email: student.email,
    dateOfBirth: student.dateOfBirth ?? '',
    className: student.className,
  };
}

function StudentForm({ student, saving, onSave, onCancel }: StudentFormProps) {
  const [values, setValues] = useState<StudentFormData>(() => toFormData(student));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');

  const isEdit = student !== null;

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const clientErrors = validateStudent(values);
    setErrors(clientErrors);
    setSubmitError('');
    if (Object.keys(clientErrors).length > 0) return;

    try {
      await onSave(values);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrors(err.fieldErrors);
        setSubmitError(err.message);
      } else {
        setSubmitError('Có lỗi không xác định');
      }
    }
  }

  function field(name: keyof StudentFormData, label: string, type = 'text', extra: object = {}) {
    return (
      <div>
        <label htmlFor={name}>{label}</label>
        <br />
        <input
          id={name}
          name={name}
          type={type}
          value={values[name]}
          onChange={handleChange}
          {...extra}
        />
        {errors[name] && <div>{errors[name]}</div>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{isEdit ? 'Sửa sinh viên' : 'Thêm sinh viên'}</h2>

      {submitError && <p>{submitError}</p>}

      {isEdit && (
        <div>
          <label>Id</label>
          <br />
          <input value={student.id} disabled />
        </div>
      )}

      {field('studentCode', 'Mã sinh viên *', 'text', { maxLength: 20 })}
      {field('fullName', 'Họ và tên *', 'text', { maxLength: 100 })}
      {field('email', 'Email *', 'email', { maxLength: 100 })}
      {field('dateOfBirth', 'Ngày sinh', 'date', { max: todayString() })}
      {field('className', 'Lớp *', 'text', { maxLength: 50 })}

      <button type="submit" disabled={saving}>
        {saving ? 'Đang lưu...' : 'Lưu'}
      </button>{' '}
      <button type="button" onClick={onCancel} disabled={saving}>
        Hủy
      </button>
    </form>
  );
}

export default StudentForm;