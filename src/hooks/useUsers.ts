import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchUsers, searchUsers } from '../api';

const USERS_PER_PAGE = 12;

export function useUsers(query: string, page: number) {
  const skip = (page - 1) * USERS_PER_PAGE;

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ['users', query, page],
    queryFn: ({ signal }) =>
      query.trim()
        ? searchUsers(query.trim(), USERS_PER_PAGE, skip, signal)
        : fetchUsers(USERS_PER_PAGE, skip, signal),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });

  const totalPages = data ? Math.ceil(data.total / USERS_PER_PAGE) : 0;

  return {
    users: data?.users ?? [],
    total: data?.total ?? 0,
    totalPages,
    isLoading,
    isFetching,
    isError,
    error,
  };
}
