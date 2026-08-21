import express from 'express';
import cors from 'cors';
import { Activity, Leaderboard, Team, User, Workout } from './models.js';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'octofit-tracker-api' });
});

const resources = [
  ['users', User],
  ['teams', Team],
  ['activities', Activity],
  ['leaderboard', Leaderboard],
  ['workouts', Workout],
] as const;

for (const [path, model] of resources) {
  app.get(`/api/${path}`, async (_request, response, next) => {
    try {
      response.json(await model.find().lean());
    } catch (error) {
      next(error);
    }
  });

  app.post(`/api/${path}`, async (request, response, next) => {
    try {
      const document = await model.create(request.body);
      response.status(201).json(document);
    } catch (error) {
      next(error);
    }
  });
}

app.use(
  (
    error: unknown,
    _request: express.Request,
    response: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(error);
    response.status(500).json({ error: 'Internal server error' });
  },
);

export default app;
