import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../../context/ThemeContext';
import { Button as ButtonStyled } from './styles';

export default function Button(props){
  const {theme} = useContext(ThemeContext);

  return (
    <ButtonStyled 
      onClick={props.onClick}
     isLight={theme === 'Light'}
    > 
       {props.children}
    </ButtonStyled>
  )
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired
}