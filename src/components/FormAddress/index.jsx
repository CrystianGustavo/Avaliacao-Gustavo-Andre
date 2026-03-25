import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

export default function FormAddress() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (user.street && user.number && user.state && user.zip) {
      navigate('/finish');
    } else {
      alert("Preencha todos os campos!");
    }
  }

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="street" value={user.street} onChange={handleChange} placeholder="Logradouro" />
      <input type="text" name="number" value={user.number} onChange={handleChange} placeholder="Número" />
      <input type="text" name="state" value={user.state} onChange={handleChange} placeholder="Estado" />
      <input type="text" name="zip" value={user.zip} onChange={handleChange} placeholder="CEP" />
      <button type="submit">Finalizar</button>
    </form>
  );
}