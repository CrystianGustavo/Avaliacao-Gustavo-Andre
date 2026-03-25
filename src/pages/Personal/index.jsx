import { Container } from './styled';
import Header from '../../components/Header'; 
import FormPersonal from '../../components/FormPersonal'; 
import BackButton from '../../components/BackButton';
import DataUser from '../../components/DataUser'; 

export default function Personal() {
  return (
    <Container>
      <Header title="DADOS PESSOAIS" />
      <FormPersonal />
      <BackButton />
      <DataUser />
    </Container>
  );
}