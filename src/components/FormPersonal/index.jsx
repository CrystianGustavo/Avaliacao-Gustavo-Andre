import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

export default function FormPersonal() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (user.cpf && user.birthDate && user.phone) {
      navigate('/address');
    } else {
      alert("Preencha todos os campos!");
    }
  }

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="cpf" value={user.cpf} onChange={handleChange} placeholder="CPF" />
      <input type="date" name="birthDate" value={user.birthDate} onChange={handleChange} />
      <input type="tel" name="phone" value={user.phone} onChange={handleChange} placeholder="Telefone" />
      <button type="submit">Continuar</button>
    </form>
  );
}