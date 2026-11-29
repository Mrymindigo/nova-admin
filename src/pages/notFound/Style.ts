import styled from 'styled-components';
import { Link } from 'react-router';

export const Page = styled.main`
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.background};
`;

export const Card = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  max-width: 420px;
  text-align: center;
`;

export const Code = styled.p`
  margin: 0;
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1;
  color: ${({ theme }) => theme.colors.accent};
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
`;

export const Message = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const BackLink = styled(Link)`
  margin-top: 0.5rem;
  padding: 0.6rem 1.5rem;
  font-weight: 600;
  color: #ffffff;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 9999px;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;