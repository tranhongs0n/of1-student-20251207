export interface Student {
  id: number;
  studentCode: string;
  fullName: string;
  email: string;
  dateOfBirth: string | null; 
  className: string;
}

export interface StudentFormData {
  studentCode: string;
  fullName: string;
  email: string;
  dateOfBirth: string; 
  className: string;
}

export type FieldErrors = Partial<Record<keyof StudentFormData, string>>;

export const EMPTY_FORM: StudentFormData = {
  studentCode: '',
  fullName: '',
  email: '',
  dateOfBirth: '',
  className: '',
};
