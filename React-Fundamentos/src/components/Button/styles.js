import styled from "styled-components";

export const Button = styled.button`
  ${({isLight}) => `
    color: ${isLight ? '#000' : '#fff'};
    background: ${isLight ? '#fff' : '#000'};
  ` 
  }
`;