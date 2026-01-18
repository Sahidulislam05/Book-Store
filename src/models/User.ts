import mongoose, { Schema, Model } from "mongoose";
import { User } from "@/types";

interface UserDocument extends Omit<User, "_id">, Document {}

const UserSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      default: "User",
      required: [true, "Please provide a name"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      select: false,
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const UserModel: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>("User", UserSchema);

export default UserModel;
