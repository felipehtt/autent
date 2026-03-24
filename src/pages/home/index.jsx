import './index.scss';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pagina-home">

      <h1>Olá</h1>
      <Link to="/login">Login</Link>

    </div>
  );
}
