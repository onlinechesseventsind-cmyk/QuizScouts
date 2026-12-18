import { Link } from 'react-router-dom';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import HanumanCharacter from '../components/HanumanCharacter';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <div className="notfound__art" aria-hidden="true">
          <HanumanCharacter mood="idle" size={170} />
        </div>
        <p className="notfound__code">404</p>
        <h1>This page wandered off on an adventure!</h1>
        <p>We could not find the page you were looking for. Let&apos;s jump back to the fun.</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={18} aria-hidden="true" /> Back home
          </Link>
          <Link to="/games" className="btn btn--ghost">
            <Gamepad2 size={18} aria-hidden="true" /> All games
          </Link>
        </div>
      </div>
    </section>
  );
}
