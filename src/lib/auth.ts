export interface User {
  email: string;
  role: "admin" | "faculty";
  name: string;
}

const CREDENTIALS = [
  { email: "admin@college.com", password: "admin123", role: "admin" as const, name: "Admin User" },
  { email: "raj.kumar@college.com", password: "faculty123", role: "faculty" as const, name: "Dr. Raj Kumar" },
  { email: "priya.sharma@college.com", password: "faculty123", role: "faculty" as const, name: "Prof. Priya Sharma" },
  { email: "amit.patel@college.com", password: "faculty123", role: "faculty" as const, name: "Dr. Amit Patel" },
  { email: "sunita.verma@college.com", password: "faculty123", role: "faculty" as const, name: "Prof. Sunita Verma" },
  { email: "deepak.singh@college.com", password: "faculty123", role: "faculty" as const, name: "Dr. Deepak Singh" },
  { email: "neha.gupta@college.com", password: "faculty123", role: "faculty" as const, name: "Prof. Neha Gupta" },
  { email: "vikram.reddy@college.com", password: "faculty123", role: "faculty" as const, name: "Dr. Vikram Reddy" },
  { email: "anita.das@college.com", password: "faculty123", role: "faculty" as const, name: "Prof. Anita Das" },
  { email: "suresh.nair@college.com", password: "faculty123", role: "faculty" as const, name: "Dr. Suresh Nair" },
  { email: "kavita.joshi@college.com", password: "faculty123", role: "faculty" as const, name: "Prof. Kavita Joshi" },
];

export function login(email: string, password: string): User | null {
  const match = CREDENTIALS.find((c) => c.email === email && c.password === password);
  if (!match) return null;
  const user: User = { email: match.email, role: match.role, name: match.name };
  localStorage.setItem("qr_user", JSON.stringify(user));
  return user;
}

export function getUser(): User | null {
  const data = localStorage.getItem("qr_user");
  return data ? JSON.parse(data) : null;
}

export function logout() {
  localStorage.removeItem("qr_user");
}
