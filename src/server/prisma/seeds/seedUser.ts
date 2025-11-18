import { SITE_DOMAIN } from '~/config.ts';
import db from '~/server/db';

export default async function seedUser() {
  await db(process.env as unknown as Env).user.createMany({
    data: [
      {
        email: `system@${SITE_DOMAIN}`,
        first: 'System',
        last: 'User',
        plan: 'none',
      },
    ],
  });
}
