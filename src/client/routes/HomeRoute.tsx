import { Link } from 'wouter';
import { SITE_NAME } from '~/config.ts';

export default function HomeRoute() {
  return (
    <div className="HomeRoute">
      <title>{`Welcome :: ${SITE_NAME}`}</title>
      <h1>Cloudflare Prisma Demo</h1>
      <main>
        <p>
          <Link to="/vote">Vote here!</Link>
        </p>
        <p>
          <Link to="/votes/list">View votes</Link>
        </p>
      </main>
    </div>
  );
}
