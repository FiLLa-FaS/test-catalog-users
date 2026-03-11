import styled from 'styled-components';
import type { User } from '../types';

interface UserCardProps {
  user: User;
}

const Card = styled.article`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 24px;
  min-width: 0;
  transition: border-color var(--transition), transform var(--transition),
    box-shadow var(--transition);

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-border-hover);
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
`;

const Avatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--color-surface-hover);
  flex-shrink: 0;
`;

const NameGroup = styled.div`
  min-width: 0;
`;

const Name = styled.h3`
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.3;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Age = styled.span`
  font-size: 0.8125rem;
  color: var(--color-text-muted);
`;

const InfoList = styled.dl`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
`;

const InfoLabel = styled.dt`
  font-size: 0.6875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  flex-shrink: 0;
  width: 60px;
`;

const InfoValue = styled.dd`
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`;

const EmailLink = styled.a`
  color: var(--color-accent);
  text-decoration: none;
  transition: opacity var(--transition);

  &:hover {
    opacity: 0.8;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 16px 0;
`;

export function UserCard({ user }: UserCardProps) {
  return (
    <Card>
      <Header>
        <Avatar
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          loading="lazy"
          width={56}
          height={56}
        />
        <NameGroup>
          <Name>{user.firstName} {user.lastName}</Name>
          <Age>{user.age} y.o.</Age>
        </NameGroup>
      </Header>
      <Divider />
      <InfoList>
        <InfoRow>
          <InfoLabel>Email</InfoLabel>
          <InfoValue>
            <EmailLink href={`mailto:${user.email}`}>{user.email}</EmailLink>
          </InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>Role</InfoLabel>
          <InfoValue>{user.company.title}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>Company</InfoLabel>
          <InfoValue>{user.company.name}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>City</InfoLabel>
          <InfoValue>{user.address.city}, {user.address.state}</InfoValue>
        </InfoRow>
      </InfoList>
    </Card>
  );
}
