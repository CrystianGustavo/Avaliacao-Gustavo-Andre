import { Container } from './styled';
import Header from '../../components/Header'; 
import BackButton from '../../components/BackButton';
import DataUser from '../../components/DataUser'; 
import FormAddress from '../../components/FormAddress';

export default function Address() {
  return (
    <Container>
      <Header title="ENDEREÇO RESIDENCIAL" />
      <FormAddress />
      <BackButton />
      <DataUser />
    </Container>
  );
}