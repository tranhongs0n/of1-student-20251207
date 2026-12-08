import type { FieldErrors, StudentFormData } from '../types/student';

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function todayString(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function validateStudent(data: StudentFormData): FieldErrors {
  const errors: FieldErrors = {};
  const code = data.studentCode.trim();
  const name = data.fullName.trim();
  const email = data.email.trim();
  const className = data.className.trim();

  if (!code) errors.studentCode = 'Mã sinh viên là bắt buộc';
  else if (code.length > 20) errors.studentCode = 'Mã sinh viên tối đa 20 ký tự';

  if (!name) errors.fullName = 'Họ và tên là bắt buộc';
  else if (name.length > 100) errors.fullName = 'Họ và tên tối đa 100 ký tự';

  if (!email) errors.email = 'Email là bắt buộc';
  else if (email.length > 100) errors.email = 'Email tối đa 100 ký tự';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Email không đúng định dạng';

  if (data.dateOfBirth && data.dateOfBirth > todayString()) {
    errors.dateOfBirth = 'Ngày sinh không được lớn hơn ngày hiện tại';
  }

  if (!className) errors.className = 'Lớp là bắt buộc';
  else if (className.length > 50) errors.className = 'Lớp tối đa 50 ký tự';

  return errors;
}

export { todayString };
