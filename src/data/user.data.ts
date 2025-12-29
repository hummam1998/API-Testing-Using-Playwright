export type PetstoreUser = {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  phone?: string;
  userStatus?: number;
};

// Single user object (for /user)
export const singleUser: PetstoreUser = {
  id: 2001,
  username: 'single_user',
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane.doe@example.com',
  password: 'password123',
  phone: '999-888-7777',
  userStatus: 1,
};

// Array of users (for /user/createWithArray)
export const userArray: PetstoreUser[] = [
  {
    id: 2002,
    username: 'array_user1',
    firstName: 'Tom',
    lastName: 'Hanks',
    email: 'tom.hanks@example.com',
    password: 'pass123',
    phone: '111-222-3333',
    userStatus: 1,
  },
  {
    id: 2003,
    username: 'array_user2',
    firstName: 'Emma',
    lastName: 'Stone',
    email: 'emma.stone@example.com',
    password: 'pass456',
    phone: '444-555-6666',
    userStatus: 1,
  },
];

// List of users (for /user/createWithList)
export const userList: PetstoreUser[] = [
  {
    id: 2004,
    username: 'list_user1',
    firstName: 'Chris',
    lastName: 'Evans',
    email: 'chris.evans@example.com',
    password: 'pass789',
    phone: '777-888-9999',
    userStatus: 1,
  },
  {
    id: 2005,
    username: 'list_user2',
    firstName: 'Scarlett',
    lastName: 'Johansson',
    email: 'scarlett.j@example.com',
    password: 'pass321',
    phone: '222-333-4444',
    userStatus: 1,
  },
];
