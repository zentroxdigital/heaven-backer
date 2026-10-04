import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";

export type UserRole = "super_admin" | "admin" | "customer";

export interface IUserAddress {
  street?: string;
  city?: string;
  postalCode?: string;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  address?: IUserAddress;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserWithPassword extends IUser {
  passwordHash: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  role?: UserRole;
}

export interface UpdateUserProfileInput {
  name?: string;
  phone?: string;
  address?: IUserAddress;
}

export interface ListUsersInput {
  search?: string;
  role?: UserRole;
  page: number;
  limit: number;
}

interface UserDocument extends Document {
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  role: UserRole;
  address?: IUserAddress;
  createdAt: Date;
  updatedAt: Date;
}

const addressSchema = new Schema(
  {
    street: String,
    city: String,
    postalCode: String,
  },
  { _id: false }
);

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    phone: String,
    role: { type: String, enum: ["super_admin", "admin", "customer"], default: "customer" },
    address: addressSchema,
  },
  { timestamps: true }
);

userSchema.set("toJSON", {
  transform: (_doc: any, ret: any) => {
    ret._id = ret._id.toString();
    delete ret.__v;
    delete ret.passwordHash;
    return ret;
  },
});

function getModel(): Model<UserDocument> {
  return mongoose.models.User || mongoose.model<UserDocument>("User", userSchema);
}

function toUser(doc: UserDocument): IUser {
  return doc.toJSON() as unknown as IUser;
}

export async function findUserById(id: string): Promise<IUser | null> {
  await connectDB();
  const doc = await getModel().findById(id);
  return doc ? toUser(doc) : null;
}

export async function findUserByEmailWithPassword(email: string): Promise<IUserWithPassword | null> {
  await connectDB();
  const doc = await getModel().findOne({ email: email.toLowerCase() }).select("+passwordHash");
  if (!doc) return null;
  const json = doc.toJSON() as unknown as IUser;
  return { ...json, passwordHash: doc.passwordHash };
}

export async function createUser(input: CreateUserInput): Promise<IUser> {
  await connectDB();
  const doc = await getModel().create({
    name: input.name,
    email: input.email,
    passwordHash: input.passwordHash,
    phone: input.phone || undefined,
    role: input.role || "customer",
  });
  return toUser(doc);
}

export async function updateUserProfile(id: string, input: UpdateUserProfileInput): Promise<IUser | null> {
  await connectDB();
  const update: Record<string, unknown> = {};
  if (input.name !== undefined) update.name = input.name;
  if (input.phone !== undefined) update.phone = input.phone || undefined;
  if (input.address !== undefined) update.address = input.address;

  const doc = await getModel().findByIdAndUpdate(id, { $set: update }, { new: true });
  return doc ? toUser(doc) : null;
}

export async function listUsers(input: ListUsersInput): Promise<{ items: IUser[]; total: number }> {
  await connectDB();
  const filter: Record<string, unknown> = {};
  if (input.role) filter.role = input.role;
  if (input.search) {
    filter.$or = [
      { name: { $regex: input.search, $options: "i" } },
      { email: { $regex: input.search, $options: "i" } },
    ];
  }

  const M = getModel();
  const [docs, total] = await Promise.all([
    M.find(filter)
      .sort({ createdAt: -1 })
      .skip((input.page - 1) * input.limit)
      .limit(input.limit),
    M.countDocuments(filter),
  ]);

  return { items: docs.map(toUser), total };
}

export async function updateUserRole(id: string, role: UserRole): Promise<IUser | null> {
  await connectDB();
  const doc = await getModel().findByIdAndUpdate(id, { $set: { role } }, { new: true });
  return doc ? toUser(doc) : null;
}

export async function upsertSuperAdmin(input: Omit<CreateUserInput, "role">): Promise<IUser> {
  await connectDB();
  const doc = await getModel().findOneAndUpdate(
    { email: input.email.toLowerCase() },
    {
      $set: {
        name: input.name,
        passwordHash: input.passwordHash,
        role: "super_admin",
        ...(input.phone ? { phone: input.phone } : {}),
      },
    },
    { upsert: true, new: true }
  );
  return toUser(doc);
}
