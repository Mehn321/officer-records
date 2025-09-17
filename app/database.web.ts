// Web-specific mock for expo-sqlite since it's not supported on web
export interface Officer {
  id?: number;
  name: string;
  email: string;
  password: string;
  rank: string;
  department: string;
}

let mockOfficers: Officer[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    rank: 'Sergeant',
    department: 'Police Department',
  },
];

export const initDatabase = async () => {
  console.log('Mock database initialized (web)');
};

export const addOfficer = async (officer: Officer) => {
  const newId = mockOfficers.length + 1;
  const newOfficer = { ...officer, id: newId };
  mockOfficers.push(newOfficer);
  return newId;
};

export const getOfficerByEmail = async (email: string): Promise<Officer | null> => {
  return mockOfficers.find(officer => officer.email === email) || null;
};

export const getAllOfficers = async (): Promise<Officer[]> => {
  return mockOfficers;
};

export const deleteOfficer = async (id: number) => {
  mockOfficers = mockOfficers.filter(officer => officer.id !== id);
};

// Empty default export to suppress expo-router warning
export default {};
