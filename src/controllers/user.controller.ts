import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/user.model';
import { createUserSchema } from '../schemas/user.schema';

export async function listUsers(_req: Request, res: Response) {
  const users = await User.find().lean();
  res.status(StatusCodes.OK).json(users);
}

export async function createUser(req: Request, res: Response) {
  const parsed = createUserSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(StatusCodes.BAD_REQUEST).json(parsed.error.format());
  }
  const created = await User.create(parsed.data);
  res.status(StatusCodes.CREATED).json(created);
}
