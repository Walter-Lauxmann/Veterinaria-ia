export interface Client {
  id: string;
  name: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface Pet {
  id: string;
  name:string;
  species: string;
  breed: string;
  age: number;
  healthProblems: string;
  ownerId: string;
}
