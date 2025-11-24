import styled from "styled-components";

export const Nav = styled.nav`
    background: #000;
    margin-top: 16px;
    padding: 16px;
    border-radius: 4px;
  a {
    border-radius: ${({theme})=> theme.borderRadius};
    padding: 5px;
    text-align: center;
    color: #fff;
    display: inline-block;
    text-decoration: none;

    :hover{
      color: red;
    }

    & + a{
      margin-left: 16px;
    }
  }
`;