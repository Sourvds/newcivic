import bcrypt from "bcryptjs";
import { z } from "zod";
import { User } from "../models/User.js";
import { AppError } from "../utils/errors.js";
import { signToken } from "../utils/jwt.js";

const authSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email(),
  password: z.string().min(6)
});

export async function registerUser(payload: unknown) {
  const input = authSchema.extend({ name: z.string().min(2) }).parse(payload);
  const existingUser = await User.findOne({ email: input.email });

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash
  });

  const token = signToken({
    sub: user._id.toString(),
    role: user.role,
    email: user.email
  });

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function loginUser(payload: unknown) {
  const input = authSchema.parse(payload);
  const user = await User.findOne({ email: input.email });

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = signToken({
    sub: user._id.toString(),
    role: user.role,
    email: user.email
  });

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function getAuthenticatedUser(userId: string) {
  const user = await User.findById(userId).lean();

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role
  };
}

