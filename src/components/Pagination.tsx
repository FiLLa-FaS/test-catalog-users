import styled from 'styled-components';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  @media (max-width: 480px) {
    gap: 2px;
  }
`;

const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 40px;
  height: 40px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid
    ${(p) => (p.$active ? 'var(--color-accent)' : 'var(--color-border)')};
  border-radius: 8px;
  background: ${(p) =>
    p.$active ? 'var(--color-accent-soft)' : 'var(--color-surface)'};
  color: ${(p) =>
    p.$active ? 'var(--color-accent)' : 'var(--color-text-secondary)'};
  font-size: 0.875rem;
  font-family: var(--font-body);
  font-weight: ${(p) => (p.$active ? 600 : 400)};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color var(--transition), background var(--transition),
    color var(--transition);

  @media (hover: hover) {
    &:hover:not(:disabled) {
      border-color: var(--color-border-hover);
      background: var(--color-surface-hover);
      color: var(--color-text);
    }
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    min-width: 36px;
    height: 36px;
    font-size: 0.8125rem;
    border-radius: 6px;
  }
`;

const Ellipsis = styled.span`
  min-width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  user-select: none;

  @media (max-width: 480px) {
    min-width: 28px;
    height: 36px;
  }
`;

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];

  if (current > 3) {
    pages.push('ellipsis');
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push('ellipsis');
  }

  pages.push(total);

  return pages;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <Nav aria-label="Pagination">
      <PageButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        &larr;
      </PageButton>

      {pages.map((page, idx) =>
        page === 'ellipsis' ? (
          <Ellipsis key={`ellipsis-${idx}`}>&hellip;</Ellipsis>
        ) : (
          <PageButton
            key={page}
            $active={page === currentPage}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </PageButton>
        ),
      )}

      <PageButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        &rarr;
      </PageButton>
    </Nav>
  );
}
