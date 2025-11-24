import styled, { css } from 'styled-components';

export default styled.input`
  width: 100%;
  height: 52px;
  padding: 0 16px;
  background: #FFFFFF;
  border-radius: 4px;
  border: 2px solid #FFFFFF;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.04);
  outline: 0;
  font-size: 16px;
  transition: border-color 0.2s ease-in;
  appearance: none;

  &:focus{
    border-color: ${({ theme }) => theme.colors.primary.main};
  }

  &::placeholder{
    color: ${({ theme }) => theme.colors.gray[200]}
  }

  ${({ theme, error }) => error && css`
      color: ${theme.colors.danger.main};
      border: 2px solid ${theme.colors.danger.main};
      border-color: ${theme.colors.danger.main} !important;
  `}

  &[disabled] {
    background-color: ${({ theme }) => theme.colors.gray[100]};
    border-color:  ${({ theme }) => theme.colors.gray[200]};
  }
`;
