import React from 'react';
import Header, { HeaderFunctional} from '../Header';
import Footer from '../Footer';
import Routes from '../../Routes';
import { BrowserRouter, Link } from 'react-router-dom';
import { Nav } from './styles';
export default function Layout() {

  return (
    <BrowserRouter>
      <HeaderFunctional/>
      <Nav>
        <Link to="/"> Home </Link>
        <Link to="/Posts"> Posts </Link>
        <Link to="/Blogs"> Blogs </Link>
        <Link to="/posts/1561?queryParams=Larysson"> Post ID </Link>
        <Link to="/postsClass/854?queryParams=Larysson"> Post Class </Link>
      </Nav>
      <Routes />
      <Footer/> 
    </BrowserRouter>
  );
}