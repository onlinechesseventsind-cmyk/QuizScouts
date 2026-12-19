import { Link } from 'react-router-dom';
import { Heart, Sun } from 'lucide-react';
import { AVAILABLE_GAMES } from '../games/registry';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <div className="site-footer__brand">
              <span className="brand__mark" aria-hidden="true">
                <Sun size={22} strokeWidth={2.6} />
              </span>
              Little Learners
            </div>
            <p>
              Playful learning games for curious kids from Nursery to Class 6. No accounts, no ads —
              just spelling, jumping and smiling.
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            <nav className="site-footer__links" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/games">All Games</Link>
              <Link to="/progress">My Progress</Link>
              <Link to="/about">About</Link>
            </nav>
          </div>

          <div>
            <h3>Ready to play</h3>
            <nav className="site-footer__links" aria-label="Playable games">
              {AVAILABLE_GAMES.map((game) => (
                <Link key={game.id} to={game.route}>
                  {game.emoji} {game.name}
                </Link>
              ))}
              <Link to="/games">More adventures coming soon</Link>
            </nav>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} Little Learners · Safe, simple learning for every child.</span>
          <span>
            Made with <Heart size={14} color="#FF9A6B" fill="#FF9A6B" aria-hidden="true" /> for young
            spellers
          </span>
        </div>
      </div>
    </footer>
  );
}
