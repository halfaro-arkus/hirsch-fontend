import React from 'react';
import { useAppSelector } from '../store/hooks';
import Login from '../pages/Login';
import UsersList from '../pages/UsersList';

interface NavigationProps {
  children?: React.ReactNode;
}

const Navigation: React.FC<NavigationProps> = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  // Si está autenticado, mostrar la lista de usuarios
  // Si no está autenticado, mostrar la página de login
  return (
    <>
      {isAuthenticated ? <UsersList /> : <Login />}
    </>
  );
};

export default Navigation;
