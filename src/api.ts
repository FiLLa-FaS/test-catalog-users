import type { UsersResponse } from './types';

const BASE_URL = 'https://dummyjson.com';

const USER_FIELDS = [
  'id',
  'firstName',
  'lastName',
  'email',
  'age',
  'image',
  'phone',
  'university',
  'company',
  'address',
].join(',');

export async function fetchUsers(
  limit: number,
  skip: number,
  signal?: AbortSignal,
): Promise<UsersResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    select: USER_FIELDS,
  });

  const response = await fetch(`${BASE_URL}/users?${params}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status}`);
  }

  return response.json();
}

export async function searchUsers(
  query: string,
  limit: number,
  skip: number,
  signal?: AbortSignal,
): Promise<UsersResponse> {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
    skip: String(skip),
  });

  const response = await fetch(`${BASE_URL}/users/search?${params}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to search users: ${response.status}`);
  }

  return response.json();
}
