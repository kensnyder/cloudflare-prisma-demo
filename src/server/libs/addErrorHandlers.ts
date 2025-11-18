import type { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import type { HonoEnv } from '~/server/env.ts';

export default function addErrorHandlers(app: Hono<HonoEnv>) {
  app.onError((err, c) => {
    // Customize logging
    console.error(`Hono app.onError: ${err.message}`);
    if (!new URL(c.req.url).pathname.startsWith('/api/')) {
      return c.redirect('/500?error=err.message');
    }

    if (err instanceof HTTPException) {
      // You can use the built-in response from the exception
      // or craft your own JSON using err.message and err.status
      return c.json({ error: err.message }, err.status);
    }

    // Default JSON error response
    return c.json(
      {
        error: 'HTTP 500: Internal Server Error',
        message: err.message,
        // Optionally include stack in non‑production
        stack: c.req.url.includes('localhost:') ? err.stack : undefined,
      },
      500,
    );
  });
  app.notFound((c) => {
    const data = {
      error: 'Not Found',
      url: c.req.url,
      method: c.req.method,
    };
    return c.json(data, 404);
  });
}
