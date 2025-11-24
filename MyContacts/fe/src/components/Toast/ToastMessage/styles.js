import styled, { keyframes, css } from 'styled-components';

const containerVariants = {
  default: css`
   background: ${({ theme }) => theme.colors.primary.main};
  `,
  success: css`
  background: ${({ theme }) => theme.colors.success.main};
 `,
  danger: css`
  background: ${({ theme }) => theme.colors.danger.main};
 `
};

const messageIn = keyframes`
  from { opacity: 0; transform: translateY(100px); }
  to { opacity: 1; transform: translateY(0px); }
`;

const messageOut = keyframes`
  from { opacity: 1; transform: translateY(0px); }
  to { opacity: 0; transform: translateY(100px); }
`;

export const Container = styled.div`
  padding: 16px 32px;
  border-radius: 4px;
  color: #fff;
  box-shadow: 0px 20px 20px -16px rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: ease 3s;
  animation: ${messageIn} 0.5s;

  ${({ isLeaving }) => isLeaving && css` animation: ${messageOut} 0.3s forwards`};

  &:focus {
    background: purple;
  }

  & + & {
    margin-top: 12px;
  }

  img {
    margin-right: 8px;
  }

  ${({ type }) => containerVariants[type] || containerVariants.default};
`;
