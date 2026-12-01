import { Link } from 'react-router-dom';
import StatusScreen from '../components/StatusScreen/StatusScreen';

const NotFound = () => (
  <StatusScreen
    title="Página não encontrada"
    action={
      <Link to="/" className="status__button">
        Voltar ao início
      </Link>
    }
  >
    O endereço que você acessou não existe.
  </StatusScreen>
);

export default NotFound;
