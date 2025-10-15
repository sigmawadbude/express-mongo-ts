import { Router } from 'express';
import userRoutes from './user.routes';

const r = Router();
r.get('/health', (_req, res) => res.json({ ok: true }));
r.use('/users', userRoutes);

export default r;
