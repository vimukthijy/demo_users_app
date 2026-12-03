import { User } from '../types/user';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getUsers = async (signal?: AbortSignal): Promise<User[]> => {
  const response = await fetch(`${BASE_URL}/users`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }

  return response.json();
};
