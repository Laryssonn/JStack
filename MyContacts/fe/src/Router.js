import { Routes, Route, useRoutes } from 'react-router-dom';
import NewContact from './pages/NewContact';
import EditContact from './pages/EditContact';
import Home from './pages/Home';

export default function Router() {
  const routes = useRoutes([
    {
      path: '/',
      element: <Home/>
    },
    {
      path: '/new',
      element: <NewContact/>
    },
    {
      path: '/edit/:id',
      element: <EditContact/>
    }
  ]);

  return routes;
}
