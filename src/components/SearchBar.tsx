import { useId } from 'react';
import styled from 'styled-components';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  totalResults: number;
  isSearching: boolean;
}

const Wrapper = styled.div`
  max-width: 480px;
  width: 100%;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const Icon = styled.svg`
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  pointer-events: none;
  transition: color var(--transition);
`;

const Input = styled.input`
  width: 100%;
  padding: 16px 20px 16px 52px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  color: var(--color-text);
  font-size: 1rem;
  letter-spacing: 0.01em;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);

  &::placeholder {
    color: var(--color-text-muted);
  }

  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent-soft);
  }

  &:focus ~ ${Icon} {
    color: var(--color-accent);
  }
`;

const ResultCount = styled.p`
  margin-top: 8px;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  min-height: 1.3em;
`;

export function SearchBar({ value, onChange, totalResults, isSearching }: SearchBarProps) {
  const inputId = useId();

  return (
    <Wrapper>
      <label htmlFor={inputId} className="sr-only">Search users</label>
      <InputWrapper>
        <Input
          id={inputId}
          type="search"
          placeholder="Search by name..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <Icon
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </Icon>
      </InputWrapper>
      <ResultCount>
        {isSearching
          ? 'Searching...'
          : value.trim()
            ? `Found ${totalResults} user${totalResults !== 1 ? 's' : ''}`
            : `${totalResults} users total`}
      </ResultCount>
    </Wrapper>
  );
}
