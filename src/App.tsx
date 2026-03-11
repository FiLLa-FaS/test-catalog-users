import { useState, useDeferredValue, useCallback } from 'react';
import styled from 'styled-components';
import { GlobalStyles } from './components/GlobalStyles';
import { SearchBar } from './components/SearchBar';
import { UserCard } from './components/UserCard';
import { Pagination } from './components/Pagination';
import { useUsers } from './hooks/useUsers';

const Layout = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 24px 80px;

  @media (max-width: 640px) {
    padding: 32px 16px 64px;
  }
`;

const Title = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 32px;
  letter-spacing: -0.02em;

  span {
    color: var(--color-accent);
  }
`;

const SearchSection = styled.div`
  margin-bottom: 40px;
`;

const Grid = styled.div<{ $dimmed: boolean }>`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 20px;
  opacity: ${(p) => (p.$dimmed ? 0.5 : 1)};
  transition: opacity 300ms ease;
`;

const PaginationWrapper = styled.div`
  margin-top: 48px;
`;

const LoadingState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: var(--color-error);
  font-size: 0.9375rem;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: var(--color-text-muted);
  font-size: 1.125rem;
`;

function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const deferredQuery = useDeferredValue(query);
  const isSearchStale = query !== deferredQuery;

  const { users, total, totalPages, isLoading, isFetching, isError } = useUsers(
    deferredQuery,
    page,
  );

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <GlobalStyles />
      <title>User Catalog</title>
      <Layout>
        <Title>
          User <span>Catalog</span>
        </Title>

        <SearchSection>
          <SearchBar
            value={query}
            onChange={handleSearch}
            totalResults={total}
            isSearching={isSearchStale || (isFetching && !isLoading)}
          />
        </SearchSection>

        {isLoading ? (
          <LoadingState>
            <Spinner />
          </LoadingState>
        ) : isError ? (
          <ErrorMessage>
            Failed to load users. Please try again later.
          </ErrorMessage>
        ) : users.length === 0 ? (
          <EmptyMessage>No users found</EmptyMessage>
        ) : (
          <>
            <Grid $dimmed={isFetching && !isLoading}>
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </Grid>
            <PaginationWrapper>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </PaginationWrapper>
          </>
        )}
      </Layout>
    </>
  );
}

export default App;
