import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import { Container } from './styled'; 
import Header from '../../components/Header'; 


export default function Home() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function handleNext() {
    if (user.name.trim() !== '') {
      navigate('/personal');
    } else {
      alert("Digite seu nome para continuar.");
    }
  }

  return (
    <Container>
       <Header title="FORMULÁRIO DE CADASTRO" />
      <input 
        type="text" 
        value={user.name} 
        onChange={(e) => setUser({ ...user, name: e.target.value })} 
        placeholder="Seu nome"
      />
      <button onClick={handleNext}>Continuar</button>
    </Container>
  );
}