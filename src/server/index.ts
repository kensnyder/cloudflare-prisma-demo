import { Hono } from 'hono';
import api_health from '~/server/api/api.health.ts';
import api_vote from '~/server/api/api.vote.ts';
import api_votes_list from '~/server/api/api.votes.list.ts';
import type { HonoEnv } from '~/server/env.ts';
import addErrorHandlers from '~/server/libs/addErrorHandlers.ts';

const app = new Hono<HonoEnv>();

api_health(app);
api_vote(app);
api_votes_list(app);
addErrorHandlers(app);

export default app;
