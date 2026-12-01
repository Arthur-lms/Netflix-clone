import StatusScreen from '../StatusScreen/StatusScreen';

const MissingApiKey = () => (
  <StatusScreen title="Falta configurar a chave da API">
    <p>
      Este projeto usa a API do TMDB. Crie um arquivo <code>.env</code> na raiz com{' '}
      <code>VITE_TMDB_API_KEY=sua_chave</code> e reinicie o servidor (<code>npm run dev</code>).
    </p>
    <p>
      Você gera a chave gratuitamente em <code>themoviedb.org/settings/api</code>.
    </p>
  </StatusScreen>
);

export default MissingApiKey;
