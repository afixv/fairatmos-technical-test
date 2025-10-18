export interface Employee {
  id?: string; 
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  hobby: string; 
  department: string;
  photo?: string; 
}

export interface ApiResponse<T> {
  data: T;
  request_id: string;
}

export interface EmployeeFormData {
  name: string;
  gender: 'Male' | 'Female' | '';
  age: number | '';
  hobby: string;
  department: string;
}

export interface FormErrors {
  name?: string;
  gender?: string;
  age?: string;
  hobby?: string;
  department?: string;
}
