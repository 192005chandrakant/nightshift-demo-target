import express from 'express';
import catalogRoutes from './routes/catalog.routes';

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(catalogRoutes);
  return app;
}
