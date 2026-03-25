import { useNavigate } from 'react-router-dom';
import { StyledButton } from './styled'; 

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <StyledButton type="button" onClick={() => navigate(-1)}>
      Voltar
    </StyledButton>
  );
}