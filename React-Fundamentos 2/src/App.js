import React from 'react';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import { ThemeProvider as StyledThemeProvider} from 'styled-components'
import GlobalStyle from './styles/global';
import Layout from './components/Layout';
import themes from './styles/themes';

class App extends React.Component {
  state = { 
    changed: false,
  };

  renderComponents(theme){
    return (
      <StyledThemeProvider theme={themes[theme] || themes.dark}>
        <GlobalStyle />
        <Layout/>
      </StyledThemeProvider>
    )
  }

  componentWillUnmount(){
    console.log('componentWillUnmount');
  }

  componentDidMount(){
    console.log('componentDidMount');
  }

  componentDidUpdate(prevProps, prevState){
    console.log('componentDidUpdate');
    console.log({prevProps, prevState});
  }

  componentDidCatch(error,  info){
    console.log('componentDidCatch');
    console.log({error, info});
  }

  shouldComponentUpdate(nextProps, nextState){
    console.log('shouldComponentUpdate');
    console.log({nextProps, nextState});

    return false
  }

  render(){
    return (
      <ThemeProvider>
        <ThemeContext.Consumer>
          {({theme}) => this.renderComponents(theme)}
        </ThemeContext.Consumer>
      </ThemeProvider>
    );
  }
}

// function App() {
 
//   const [theme, setTheme] = useLocalState('theme','dark');

//   const currentTheme = useMemo(() => themes[theme] || themes.dark, [theme]);
  
//   const handleToggleTheme = useCallback(() => {
//     setTheme(prevState => prevState === 'dark' ? 'light' : 'dark');
//   }, []);

//   return (
//     <ThemeContextComponent
//       currentTheme={currentTheme}
//       theme={{
//         selectedTheme: theme,
//         onToggleTheme: handleToggleTheme
//       }}
//     >
//       <GlobalStyle />
//       <Layout/>
//     </ThemeContextComponent>
//   );
// };

// function useLocalState(key, initialValue = ''){
//   const [state, setState] = useState(
//     () => localStorage.getItem(key) || initialValue  
//   );

//   useEffect(() =>{
//     localStorage.setItem(key, state);
//   }, [state, key])

//   return [state, setState];
// }

export default App;