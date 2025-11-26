export type UserEntity = {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  // Add any other fields that your UserEntity has
};

export type Role = "STUDENT" | "TEACHER" | "SECRETARY" | "ADMIN"; 

export interface Student {
  id?: number; // optional, since backend usually generates it
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  mobile?: string;
  role: Role;   // value set by backend or when creating
  teacher?: Teacher; // can be null or object
  type: "STUDENT";   // always constant
}

export type Teacher = {
  id?: number;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  mobile?: string;
  role: Role;
  students?: Student[]; // list of students assigned
  type: "TEACHER";
};

export type Fahrzeug = {
  Kennzeichen: string;
  Modell: string;
  Klasse: string;
  nextInspectionDate: string;
}