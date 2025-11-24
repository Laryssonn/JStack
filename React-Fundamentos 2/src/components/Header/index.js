import React, { useContext, Component } from 'react';
import { Container } from './styles';
import { ThemeContext } from '../../context/ThemeContext';
import { useHistory } from 'react-router-dom';

export default class Header extends Component{
  
  static contextType = ThemeContext;

  render(){
    const { theme, handleToggleTheme } = this.context;
    return (
      <Container>
        <h1>JStack's Blog</h1>
        <button onClick={handleToggleTheme} type="button">
          { theme === 'light' ? '🌚' : '🌞'}
        </button>
      </Container>
    );
  }
}

export function HeaderFunctional() {
  const history = useHistory();
  const {theme, handleToggleTheme} = useContext(ThemeContext);

  function handleNavigate(){
    history.push('/posts');
  }
  
  return (
    <Container>
      <h1>JStack's Blog</h1>
      <button onClick={handleToggleTheme} type="button">
        { theme === 'light' ? '🌚' : '🌞'}
      </button>
      <button onClick={handleNavigate} style={{ color: '#fff'}}> 
        Navegar
      </button>
      <button onClick={() => history.goBack()} style={{ color: '#fff'}}> 
        Back
      </button>
    </Container>
  );
}