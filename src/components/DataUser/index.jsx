import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { StyledDataContainer } from './Styled';

export default function DataUser() {
  const { user } = useContext(UserContext);

  return (
    <StyledDataContainer>
      <h3>DADOS JÁ INFORMADOS:</h3>
      {user.name && <p>Nome: {user.name}</p>}
      {user.cpf && <p>CPF: {user.cpf}</p>}
      {user.birthDate && <p>Data de Nascimento: {user.birthDate}</p>}
      {user.phone && <p>Telefone: {user.phone}</p>}
      {user.street && <p>Logradouro: {user.street}, {user.number}</p>}
      {user.state && <p>Estado: {user.state} - CEP: {user.zip}</p>}
    </StyledDataContainer>
  );
}