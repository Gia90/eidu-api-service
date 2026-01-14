const usersData = [
  { id: 1, email: "user1@example.com", password: "hashed_pass1" },
  { id: 2, email: "user2@example.com", password: "hashed_pass2" },
];

// Mock hashing
const hash = (password: string) => `hashed_${password}`;

const userExists = (email: string) => usersData.find((u) => u.email === email);

const createUser = (email: string, password: string) => {
  const newUser = {
    id: usersData.length + 1,
    email,
    password: hash(password),
  };

  usersData.push(newUser);
  return { id: newUser.id, email: newUser.email };
};

const getUser = (email: string, password: string) =>
  usersData.find((u) => u.email === email && u.password === hash(password));

export { userExists, createUser, getUser };
