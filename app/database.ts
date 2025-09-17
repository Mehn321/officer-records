import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

const db = Platform.OS === 'web' ? null : SQLite.openDatabaseSync('officer_records.db');

export interface Officer {
  id?: number;
  name: string;
  email: string;
  password: string;
  rank: string;
  department: string;
}

export const initDatabase = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS officers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        rank TEXT NOT NULL,
        department TEXT NOT NULL
      );
    `);
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

export const addOfficer = async (officer: Officer) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO officers (name, email, password, rank, department) VALUES (?, ?, ?, ?, ?)',
      [officer.name, officer.email, officer.password, officer.rank, officer.department]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error adding officer:', error);
    throw error;
  }
};

export const getOfficerByEmail = async (email: string): Promise<Officer | null> => {
  try {
    const result = await db.getFirstAsync('SELECT * FROM officers WHERE email = ?', [email]);
    return result as Officer | null;
  } catch (error) {
    console.error('Error getting officer:', error);
    return null;
  }
};

export const getAllOfficers = async (): Promise<Officer[]> => {
  try {
    const result = await db.getAllAsync('SELECT * FROM officers');
    return result as Officer[];
  } catch (error) {
    console.error('Error getting officers:', error);
    return [];
  }
};

export const deleteOfficer = async (id: number) => {
  try {
    await db.runAsync('DELETE FROM officers WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting officer:', error);
    throw error;
  }
};

// Empty default export to suppress expo-router warning
export default {};
