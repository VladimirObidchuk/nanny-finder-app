import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: #343a40;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
`;

const NavLink = styled(Link)`
  margin-left: 1.5rem;
  text-decoration: none;
  color: #343a40;
  font-size: 1.1rem;
`;

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
`;

const Button = styled.button`
  margin-left: 1rem;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
`;

const LoginButton = styled(Button)`
  background-color: transparent;
  border: 1px solid #007bff;
  color: #007bff;
`;

const SignupButton = styled(Button)`
  background-color: #007bff;
  border: 1px solid #007bff;
  color: white;
`;

const LogoutButton = styled(Button)`
  background-color: transparent;
  border: 1px solid #dc3545;
  color: #dc3545;
`;

const Header = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <HeaderContainer>
      <Logo to="/">NannyFinder</Logo>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/nannies">Nannies</NavLink>
        {currentUser && <NavLink to="/favorites">Favorites</NavLink>}
      </Nav>
      <AuthButtons>
        {currentUser ? (
          <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
        ) : (
          <>
            <LoginButton as={Link} to="/login">Login</LoginButton>
            <SignupButton as={Link} to="/signup">Sign Up</SignupButton>
          </>
        )}
      </AuthButtons>
    </HeaderContainer>
  );
};

export default Header;
