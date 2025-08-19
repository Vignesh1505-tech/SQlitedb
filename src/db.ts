// db.js
import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const getDBConnection = async () => {
  return await SQLite.openDatabase({ name: 'studentApp.db', location: 'default' });
};

const createTables = async () => {
  const db = await getDBConnection();

  // Create user table
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      phone TEXT NOT NULL,
      password TEXT NOT NULL
    );`
  );

  // Create student table
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      class TEXT,
      section TEXT,
      schoolName TEXT,
      gender TEXT,
      dob TEXT,
      bloodGroup TEXT,
      fatherName TEXT,
      motherName TEXT,
      contact TEXT,
      address1 TEXT,
      address2 TEXT,
      city TEXT,
      state TEXT,
      zip TEXT,
      emergencyContact TEXT,
      location TEXT,
      profilePic TEXT
    );`
  );
};
const getAllStudents = async () => {
  const db = await getDBConnection();
  const results = await db.executeSql('SELECT * FROM students');
  const students = [];

  for (let i = 0; i < results[0].rows.length; i++) {
    students.push(results[0].rows.item(i));
  }

  return students;
};




const insertUser = async ({ username, phone, password }) => {
  const db = await getDBConnection();
  await db.executeSql(
    `INSERT INTO users (username, phone, password) VALUES (?, ?, ?)`,
    [username, phone, password]
  );
};

const insertStudent = async (student) => {
  const db = await getDBConnection();
  const {
    name, class: studentClass, section, schoolName, gender, dob,
    bloodGroup, fatherName, motherName, contact, address1, address2,
    city, state, zip, emergencyContact, location, profilePic
  } = student;

  await db.executeSql(
    `INSERT INTO students (name, class, section, schoolName, gender, dob, bloodGroup, fatherName, motherName, contact, address1, address2, city, state, zip, emergencyContact, location, profilePic)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, studentClass, section, schoolName, gender, dob, bloodGroup, fatherName, motherName, contact, address1, address2, city, state, zip, emergencyContact, location, profilePic]
  );
};

const loginUser = async (username, password) => {
  const db = await getDBConnection();
  const results = await db.executeSql(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password]
  );

  const user = results[0].rows.length > 0 ? results[0].rows.item(0) : null;
  return user;
};

export { getDBConnection, createTables, insertUser, insertStudent,getAllStudents,loginUser };