import type { FieldErrors, Student, StudentFormData } from '../types/student';

const BASE_URL = `${import.meta.env.PUBLIC_API_URL}/api/students`;

export class ApiError extends Error {
  status: number;
  fieldErrors: FieldErrors;

  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch {
    throw new ApiError(0, 'Không kết nối được tới máy chủ. Kiểm tra backend đã chạy chưa.');
  }

  if (!response.ok) {
    let message = `Lỗi ${response.status}`;
    let fieldErrors: FieldErrors = {};
    try {
      const body = await response.json();
      message = body.message ?? message;
      fieldErrors = body.fieldErrors ?? {};
    } catch {    }
    throw new ApiError(response.status, message, fieldErrors);
  }

  if (response.status === 204) {
    return undefined as T; 
  }
  return response.json() as Promise<T>;
}

function toBody(data: StudentFormData) {
  return JSON.stringify({ ...data, dateOfBirth: data.dateOfBirth || null });
}

export function getStudents(): Promise<Student[]> {
  return request<Student[]>(BASE_URL);
}

export function getStudent(id: number): Promise<Student> {
  return request<Student>(`${BASE_URL}/${id}`);
}

export function createStudent(data: StudentFormData): Promise<Student> {
  return request<Student>(BASE_URL, { method: 'POST', body: toBody(data) });
}

export function updateStudent(id: number, data: StudentFormData): Promise<Student> {
  return request<Student>(`${BASE_URL}/${id}`, { method: 'PUT', body: toBody(data) });
}

export function deleteStudent(id: number): Promise<void> {
  return request<void>(`${BASE_URL}/${id}`, { method: 'DELETE' });
}