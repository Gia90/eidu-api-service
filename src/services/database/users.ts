// Mocked DB User table
const usersData = [
  {
    id: 1,
    email: "student@example.com",
    password: "hashed_pass1",
    groups: ["student"],
  },
  {
    id: 2,
    email: "admin@example.com",
    password: "hashed_pass2",
    groups: ["admin"],
  },
  {
    id: 3,
    email: "teacher@example.com",
    password: "hashed_pass3",
    groups: ["teacher"],
  },
];

// Mock hashing
const hash = (password: string) => `hashed_${password}`;

const userExists = (email: string) => usersData.find((u) => u.email === email);

const createUser = (email: string, password: string) => {
  const newUser = {
    id: usersData.length + 1,
    email,
    password: hash(password),
    groups: ["student"],
  };

  usersData.push(newUser);
  return { id: newUser.id, email: newUser.email, groups: newUser.groups };
};

const getUser = (email: string, password: string) =>
  usersData.find((u) => u.email === email && u.password === hash(password));

export { userExists, createUser, getUser };
