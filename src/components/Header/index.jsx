import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { StyledHeader } from './styled';

export default function Header({ title }) {
  const { user } = useContext(UserContext);

  return (
    <StyledHeader>
      <h2>{title}</h2>
      <span>{user.name}</span>
    </StyledHeader>
  );
}