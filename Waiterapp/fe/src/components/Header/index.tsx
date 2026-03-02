import { Container, Content } from './styes';
import logo from '../../assets/images/logo.svg';

export function Header() {
  return (
    <Container>
      <Content>
        <div className="page-datails">
          <h1>Pedidos</h1>
          <h2>Acompanhe os pedidos dos clientes</h2>
        </div>

        <img src={logo} alt="Waiterapp Logo" />
      </Content>
    </Container>
  );
}
