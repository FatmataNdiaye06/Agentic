import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { currentUser } from './middlewares/currentUser.middleware.js';
import cotisationRoutes from './routes/cotisation.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import auditRoutes from './routes/audit.routes.js';
import membreRoutes from './routes/membre.routes.js';
import { HttpError } from './utils/HttpError.js';

const app = express();
app.use(cors({ origin: config.frontendOrigin }));
app.use(express.json());

app.get('/api/health', (req, res) => res.status(200).json({ success: true, message: 'Femmes Espoir API opérationnelle.' }));

app.use('/api', currentUser);
app.use('/api/cotisations', cotisationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/membres', membreRoutes);

app.use((req, res, next) => next(new HttpError(404, 'Route introuvable.')));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status === 500 ? 'Une erreur interne est survenue.' : err.message
  });
});

app.listen(config.port, () => {
  console.log(`Femmes Espoir API démarrée sur http://localhost:${config.port}`);
});

export default app;
