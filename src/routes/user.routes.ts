import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { createUser, listUsers } from '../controllers/user.controller';

const r = Router();

r.get('/', asyncHandler(listUsers));
r.post('/', asyncHandler(createUser));

export default r;
