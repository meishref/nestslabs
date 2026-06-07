export interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  password: string;
  email: string;
  avatar?: string;
  courses: number[];
}
