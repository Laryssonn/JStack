import React from "react";
import PropTypes from 'prop-types';
import Button from "../Button";
import Title from "../Title";
import { ThemeContext } from "../../context/ThemeContext";

function Header({title, children}){
  const {onToggleTheme} = React.useContext(ThemeContext);

  return(
    <>
      <Title>{title}</Title>
      <Button onClick={onToggleTheme} >
        Mudar Tema
      </Button>
      <br/>
      {children}
    </>
  );
}

export default Header;

Header.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired
};

Header.defaultProps = {
  title: `JStack's Blog`,
}