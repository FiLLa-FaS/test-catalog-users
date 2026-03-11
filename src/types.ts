export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  image: string;
  phone: string;
  university: string;
  company: {
    department: string;
    name: string;
    title: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    country: string;
  };
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
