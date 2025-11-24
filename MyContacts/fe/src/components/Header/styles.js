import styled from 'styled-components';

export const Container = styled.header`
    margin-top: 74px;
    margin-bottom: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
 `;

export const InputSearchContainer = styled.div`
    margin-top: 48px;
    width: 100%;
    input {
      width: 100%;
      height: 50px;
      border: none;
      border-radius: 25px;
      background: #FFFFFF;

      outline-color: #5061FC;
      padding: 0 16px;

      &::placeholder{
        color: #BCBCBC;
      }
    }
`;
